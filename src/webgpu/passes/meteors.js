//Shooting stars. The state engine works out in batches where each will fall, how bright it
//gets and what colours it burns with (src/cpp/state-engine/meteors); this plays them back as
//glowing ribbons, all in one draw.
import * as THREE from 'three/webgpu';
import {Fn, float, int, vec3, vec4, attribute, cross, instanceIndex, max, mix, mx_noise_float, select, smoothstep, storage, uniform, varying} from 'three/tsl';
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
const SHUTTER = 0.022;              //seconds the eye smears the head over: it is a streak, never a dot
const WAKE_SECONDS = 0.075;         //for the light behind the head to fall to a third
const WAKE_LIFE = 0.8;              //when nothing of it is left to draw
const TRAIN_SECONDS = 1.1;          //the same for the green glow a fast, bright one leaves
const TRAIN_LIFE = [5.0, 28.0];     //when that is gone, for the faintest and the strongest
const TRAIN_LIGHT = 0.03;           //against the light that left it
const EMBERS = 0.45;                //how much of a train fades over its whole life instead
const FAINTEST_TRAIN = 0.06;        //too faint to be worth drawing
const TRAIN_COLOR = vec3(0.35, 1.3, 0.55);
const WHITENING = {dim: 0.15, bright: 0.85};   //how far a colour burns out to white, 0 to 1
const CORE_PIXELS = 0.8;
const CORE_LIMIT = 1.7;             //past this a core only grows wider, or its edge would be cut out
const GLARE_PIXELS = 1.5;           //how far the light spills
const GLARE_LIGHT = 0.42;
const FLICKER = 0.3;                //of the burning, and so of the wake it leaves
const FLICKER_RATE = 42.0;          //a second
const FRAY = 0.55;                  //how much the wake breaks up as it cools
//A stone that breaks sheds pieces, which the air slows more: km/s^2 behind, and km/s sideways
const PIECES = [[16.0, 0.09, 0.5], [38.0, -0.16, 0.36], [75.0, 0.05, 0.26]];
//The winds up there, in km/s, turn and reverse every few kilometres of height, and bend a train
//into curves. Every train of the night hangs in the same ones.
const WIND = 0.075;

export class MeteorRenderer {
  constructor(skyDirector){
    const {A, U, T, data} = skyContext(skyDirector);
    const S = createSkyNodes(A, U, T);
    const settings = data.skyMeteors;
    const worker = skyDirector.webAssemblyWorker;

    //Two vec4s for each meteor: when it started, how long it burns, its train and how long that
    //lasts; then when it breaks up, and a number of its own. Then two for
    //each point of its track: the place and its light, and the colour.
    const heads = new THREE.StorageBufferAttribute(new Float32Array(MOST_AT_ONCE * 8), 4);
    const tracks = new THREE.StorageBufferAttribute(new Float32Array(MOST_AT_ONCE * POINTS * 8), 4);
    //Something harmless to draw before there are any: somewhere on a path, and with no light
    heads.array.set([0.0, 1.0, 0.0, 1.0, -1.0, 0.0, 0.0, 0.0]);
    for(let i = 0; i < POINTS; ++i) tracks.array.set([100.0, 100.0, i, 0.0, 1.0, 1.0, 1.0, 0.0], i * 8);
    const headNode = storage(heads, 'vec4', MOST_AT_ONCE * 2).toReadOnly();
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
    //When what is here was given off, when the stone broke, and its own number; pixels to a km along the path
    const vLife = varying(vec4(0.0), 'vMeteorLife');
    const vSpeed = varying(vec4(0.0), 'vMeteorSpeed');
    const vDirection = varying(vec3(0.0), 'vMeteorDirection');

    const wind = height => vec3(
      height.mul(0.52).add(1.3).sin().mul(0.7).add(height.mul(1.37).sin().mul(0.45)), 0.0,
      height.mul(0.41).add(4.1).sin().mul(0.8).add(height.mul(1.13).add(2.0).sin().mul(0.4))).mul(WIND);

    const positionNode = Fn(function(){
      const row = attribute('position', 'vec3').x.toVar(), side = attribute('position', 'vec3').y;
      const info = headNode.element(int(instanceIndex).mul(2)).toVar(), more = headNode.element(int(instanceIndex).mul(2).add(1)).toVar();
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
      const oldest = age.sub(info.w).clamp(0.0, headTime).toVar();
      //Two rows round off the front, one the back, and the rest crowd towards the head
      const back = row.sub(1.0).div(ROWS - 2).clamp(0.0, 1.0).toVar();
      const time = mix(headTime, oldest, back.mul(back)).toVar();
      const here = sample(time, false), head = sample(headTime, false), colour = sample(time, true);

      //Height over the curve of the Earth
      const height = here.y.add(here.x.mul(here.x).add(here.z.mul(here.z)).div(2.0 * 6371.0));
      const blown = here.xyz.add(wind(height).mul(age.sub(time))).toVar();
      const n = blown.normalize().toVar(), nHead = head.xyz.normalize().toVar();
      const path = sample(duration, false).xyz.sub(sample(float(0.0), false).xyz).toVar();
      //Every place on a straight path is on one great circle, so one vector points across it all
      const across = cross(nHead, path).toVar();
      across.divAssign(across.length().max(1e-5));
      const ahead = cross(across, nHead).toVar();

      //The stars' own scale: a magnitude and the exposure make a brightness
      const exposure = S.starExposure(S.sunlitAir(n, S.tableUV(n, float(0.0))).add(S.moonlitAir(n, S.tableUV(n, float(0.0))))).toVar();
      const shown = point => exposure.min(2.7).mul(0.2).sub(point.xyz.length().mul(0.01).log2().mul(0.30103))
        .mul(3.321928).exp2().mul(point.w.max(0.0).sqrt());
      //It dies away, rather than stopping at a line
      const e = shown(here).mul(smoothstep(0.0, 0.07, duration.sub(time))).toVar(), eHead = shown(head).mul(age.sub(duration).max(0.0).div(-0.045).exp()).toVar();

      //Wide enough for the glare to fade out in
      const far = head.xyz.length().toVar();
      const speed = path.length().div(duration).toVar();
      //Radians to a kilometre along the path, and across it
      const slant = cross(nHead, path.normalize()).length().div(far).toVar();
      const glare = eHead.max(0.0).sqrt().mul(GLARE_PIXELS * 12.0).clamp(12.0, 130.0).mul(pixel).toVar();
      const narrow = pixel.mul(e.max(0.0).sqrt().mul(5.0).add(9.0)).add(age.sub(time).mul(train).mul(0.0009));
      const width = mix(glare, narrow, smoothstep(0.4, 1.6, n.distance(nHead).div(glare)).mul(select(row.greaterThan(1.5), 1.0, 0.0))).toVar();
      const beyond = select(row.lessThan(0.5), glare, float(0.0)).toVar();
      const direction = n.add(ahead.mul(beyond)).add(across.mul(side).mul(width)).normalize().toVar();

      vPlace.assign(vec4(side.mul(width), n.sub(nHead).dot(ahead).add(beyond), age.sub(time), train));
      vLight.assign(vec4(colour.xyz, e));
      vHead.assign(vec4(sample(headTime, true).xyz, eHead));
      vLife.assign(vec4(time, headTime, more.x, more.y));
      vSpeed.assign(vec4(speed.mul(slant).div(pixel), slant.div(pixel), float(1.0).div(far.mul(pixel)), info.w));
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

      const given = vLife.x.toVar(), headTime = vLife.y, own = vLife.w.mul(97.0).toVar();
      const life = vSpeed.w.toVar();

      //Burning is uneven, and what flared on the way stays brighter in the wake: the same noise,
      //read at the head for its flicker and along the path for the wake's
      const uneven = t => mx_noise_float(vec3(t.mul(FLICKER_RATE), own, 0.0)).add(mx_noise_float(vec3(t.mul(FLICKER_RATE * 2.7), own, 5.0)).mul(0.5)).mul(FLICKER).add(1.0);
      const beat = uneven(headTime).toVar();
      const here = e.mul(uneven(given)).toVar(), front = eHead.mul(beat).toVar();

      //The head, smeared back along its path, thin in front and fullest just behind
      const smear = vSpeed.x.mul(SHUTTER).max(0.5).toVar();
      const along = y.negate().clamp(0.0, smear).toVar();
      const off = y.add(along).toVar();
      const belly = smoothstep(-0.25, 0.55, along.div(smear)).toVar();
      const full = front.sqrt().mul(0.3).add(CORE_PIXELS).min(3.2).toVar();
      const core = full.mul(mix(0.5, 1.0, belly)).toVar();
      const h2 = x.mul(x).add(off.mul(off)).toVar();
      const soft = v => v.div(v.div(CORE_LIMIT).add(1.0));
      const point = soft(front.mul(1.6)).mul(h2.div(core.mul(core).mul(-2.0)).exp()).mul(mix(0.7, 1.0, belly));
      //Light spilt in the eye: a long, soft skirt with no edge of its own
      const reach = eHead.sqrt().mul(GLARE_PIXELS).max(1.2).toVar();
      const edge = eHead.sqrt().mul(GLARE_PIXELS * 12.0).clamp(12.0, 130.0);
      const halo = front.div(front.add(5.0)).mul(GLARE_LIGHT).mul(h2.div(reach.mul(reach)).add(1.0).pow(-0.8))
        .mul(smoothstep(0.1, 1.0, r2.sqrt().div(edge)).oneMinus());

      //The wake cools, spreads and frays: noise is taken away rather than multiplied in, so that
      //it comes apart into shreds
      const passed = select(y.lessThan(0.0), 1.0, 0.0);
      const cooling = since.div(-2.0 * WAKE_SECONDS).exp().toVar();
      const cold = since.div(WAKE_SECONDS * 4.0).clamp(0.0, 1.0).toVar();
      const shreds = mx_noise_float(vec3(given.mul(38.0), x.mul(0.22).add(own), since.mul(5.0))).toVar();
      const sway = mx_noise_float(vec3(given.mul(30.0), own, since.mul(3.0).add(9.0))).mul(cold).mul(1.1).toVar();
      const thin = here.max(0.0).sqrt().mul(0.26).add(CORE_PIXELS).min(2.8).mul(mix(1.0, 0.75, cold)).toVar();
      const wx = x.sub(sway).toVar();
      const lit = soft(here.mul(1.25)).mul(cooling).toVar();
      const wake = lit.mul(wx.mul(wx).div(thin.mul(thin).mul(-2.0)).exp()).mul(shreds.sub(0.25).mul(cold).mul(FRAY * 2.0).add(1.0).clamp(0.0, 1.6))
        .add(lit.mul(0.16).mul(wx.mul(wx).div(thin.mul(thin).mul(5.0)).add(1.0).pow(-1.2))).mul(passed);

      //Pieces, falling behind and fading as they are spent
      const apart = headTime.sub(vLife.z).toVar();
      const pieces = float(0.0).toVar();
      PIECES.forEach(function([slowing, sideways, share], i){
        const back = apart.mul(apart).mul(0.5 * slowing).mul(vSpeed.y).toVar();
        const px = x.sub(apart.mul(sideways).mul(vSpeed.z)), py = y.add(back).toVar();
        const tail = py.max(0.0).mul(0.7).toVar();
        const d2 = px.mul(px).add(tail.mul(tail)).add(py.min(0.0).mul(py.min(0.0)).mul(0.9)).toVar();
        const size = full.mul(0.6).toVar();
        pieces.addAssign(soft(front.mul(share)).mul(d2.div(size.mul(size).mul(-2.0)).exp()).mul(apart.mul(-3.0 - i * 2.0).exp()));
      });
      pieces.mulAssign(select(vLife.z.greaterThanEqual(0.0).and(apart.greaterThan(0.0)), 1.0, 0.0));

      //The train: patchy along its length, wider with time
      const spread = since.mul(0.0003).div(pixel).add(CORE_PIXELS + 0.4).toVar();
      const patchy = mx_noise_float(vec3(given.mul(26.0), own, since.mul(0.12))).add(mx_noise_float(vec3(given.mul(44.0), x.div(spread).mul(0.5).add(own), since.mul(0.3))).mul(0.6))
        .mul(smoothstep(0.0, 4.0, since).mul(0.8).add(0.35)).add(0.9).clamp(0.05, 1.7);
      const fading = since.div(-2.0 * TRAIN_SECONDS).exp().mul(1.0 - EMBERS).add(since.div(life.mul(-0.5)).exp().mul(EMBERS));
      const glow = soft(e).mul(2.0).mul(train).mul(Math.sqrt(TRAIN_LIGHT)).mul(fading).mul(patchy)
        .mul(x.mul(x).div(spread.mul(spread).mul(2.0)).add(1.0).pow(-2.0)).mul(passed)
        .mul(smoothstep(0.0, 0.3, since)).mul(smoothstep(life.mul(0.55), life, since).oneMinus());

      const light = tint(vLight.xyz, e).mul(sRGBToLinear(vec3(max(wake, 0.0))))
        .add(tint(vHead.xyz, eHead).mul(sRGBToLinear(vec3(point.add(halo).add(pieces)))))
        .add(TRAIN_COLOR.mul(sRGBToLinear(vec3(glow)))).toVar();
      light.mulAssign(S.transmittance(S.tableUV(direction, float(0.0))));
      light.mulAssign(smoothstep(0.8, 1.0, U.sunHorizonFade).oneMinus());
      light.mulAssign(smoothstep(0.0, 0.01, direction.y));
      if(data.skyCloud.cloudsEnabled) light.mulAssign(S.cloudMap(direction).a.oneMinus());
      //Each channel on its own would clip a bright one to white. Mostly keep its hue.
      const peak = max(light.x, max(light.y, light.z)).max(1e-6).toVar();
      return vec4(mix(light.div(peak).mul(skyToneMap(vec3(peak))), skyToneMap(light), mix(WHITENING.dim, WHITENING.bright, smoothstep(1.0, 4.5, peak))), 1.0);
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

    const afterglow = m => m.train > FAINTEST_TRAIN ? TRAIN_LIFE[0] + (TRAIN_LIFE[1] - TRAIN_LIFE[0]) * m.train * m.train : WAKE_LIFE;
    const lifeOf = m => m.duration + afterglow(m);
    //Only when one starts or is over: in between, the shader needs nothing but the time.
    const upload = function(){
      base = now();
      falling.forEach(function(m, slot){
        heads.array.set([m.starts - base, m.duration, m.train, afterglow(m), m.breaks, m.own, 0.0, 0.0], slot * 8);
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
        const m = {starts, duration: f[offset + 1], train: f[offset + 13], breaks: f[offset + 14], own: f[offset] * 7.31 % 1.0, shower: f[offset + 9], magnitude: f[offset + 8], floats: f, offset};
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
