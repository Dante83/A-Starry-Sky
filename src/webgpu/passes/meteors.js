//Shooting stars. The state engine works out in batches where each will fall, how bright it
//gets and what colours it burns with (src/cpp/state-engine/meteors); this plays them back as
//glowing ribbons, all in one draw.
import * as THREE from 'three/webgpu';
import {Fn, float, int, vec3, vec4, attribute, cross, instanceIndex, max, mix, mx_noise_float, positionGeometry, select, smoothstep, storage, uniform, varying} from 'three/tsl';
import {sRGBToLinear} from '../nodes/atmosphere-functions.js';
import {createSkyNodes} from '../nodes/sky.js';
import {aesFilmic} from '../nodes/tonemap.js';
import {skyContext} from '../context.js';

//As laid out in MeteorShowers.h
const HEADER = 16, POINTS = 32, TRACK = 5, STRIDE = HEADER + POINTS * TRACK;
const BATCH_SECONDS = 300.0, ASK_AHEAD = 60.0;
const MOST_IN_A_BATCH = 1024;       //MAXIMUM_METEORS in the worker

const MOST_AT_ONCE = 192;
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
//The thin streak along the path just flown, which every meteor draws: part wake, part the eye
//holding on to what it saw. Its light against the head's, and how long that takes to fall to a third
const STREAK_LIGHT = 0.35;
const STREAK_SECONDS = 0.16;
const STREAK_PIXELS = 0.65;
const WAKE_LIFE = 1.2;              //when nothing of it is left to draw
const TRAIN_SECONDS = 0.55;         //the same for the green glow a fast, bright one leaves
const TRAIN_LIFE = [2.5, 16.0];     //when that is gone, for the faintest and the strongest
const TRAIN_LIGHT = 0.03;           //against the light that left it
//What lingers after the green: the light of chemistry, not of heat, dim and yellowish, and only
//after the strongest
const EMBERS = 0.9;
const EMBER_COLOR = vec3(1.25, 0.95, 0.5);
const FAINTEST_TRAIN = 0.06;        //too faint to be worth drawing
const TRAIN_COLOR = vec3(0.35, 1.3, 0.55);
const WHITENING = {dim: 0.15, bright: 0.85};   //how far a colour burns out to white, 0 to 1
const CORE_PIXELS = 0.8;
const CORE_LIMIT = 1.7;             //past this a core only grows wider, or its edge would be cut out
const GLARE_PIXELS = 1.5;           //how far the light spills
const GLARE_LIGHT = 0.42;
//Bloom, as the sun's and the moon's: [size in pixels, strength], for a head of about magnitude
//-9. It shrinks and weakens steadily to nothing near magnitude 1.
const BLOOM = [[4.0, 0.5], [12.0, 0.2], [34.0, 0.075]];
const GLOW_PIXELS = 170.0;          //half the quad the widest is drawn on
const WAKE_BLOOM = 0.1;
//Fireballs light the air and the land the way the moon does, by what share of a full moon's
//light they give. The eye is more open on a night without a moon, so the air has a little help.
const FULL_MOON = {magnitude: -12.7, air: 0.63, land: 0.8};
const LIGHTS_FROM = -4.5;           //magnitude where that starts to be worth working out
const DARK_ADAPTED = 4.0;
const FLICKER = 0.3;                //of the burning, and so of the wake it leaves
const FLICKER_RATE = 42.0;          //a second
const FRAY = 0.55;                  //how much the wake breaks up as it cools
//A stone that breaks sheds pieces, which the air slows more: km/s^2 behind, and km/s sideways
const PIECES = [[16.0, 0.09, 0.5], [38.0, -0.16, 0.36], [75.0, 0.05, 0.26]];
//The winds up there, in km/s, turn and reverse every few kilometres of height, and bend a train
//into curves. Every train of the night hangs in the same ones.
const WIND = 0.075;

//  A pebble older than the seas
//  fell half of forever, and then
//  spent all it was in half a breath,
//  and will not pass this way again.
//
//  We gave it iron, salt and green,
//  a thread of light, a wind to bend it,
//  and room enough among the rest
//  that nothing cuts it short but ending.
//
//  So if you came to read the code
//  and night has found you, leave it. Go
//  look up. The real ones need no frame,
//  and no one has to run the show.
//
//  A wish, made on the first to fall, Christmas Eve 2026:
//  may whoever stands beneath this sky
//  have someone near to say "look!" to.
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

    //Reads a meteor's track at a time since its start: the place and its light, or the colour
    const sampler = (first, duration) => function(time, colour){
      const at = time.div(duration).clamp(0.0, 1.0).mul(POINTS - 1).toVar();
      const i = at.floor().min(POINTS - 2).toVar();
      const k = first.add(int(i).mul(2)).add(colour ? 1 : 0).toVar();
      return mix(trackNode.element(k), trackNode.element(k.add(2)), at.sub(i)).toVar();
    };
    //The stars' own scale: a magnitude and the exposure make a brightness
    const shownAt = function(n){
      const exposure = S.starExposure(S.sunlitAir(n, S.tableUV(n, float(0.0))).add(S.moonlitAir(n, S.tableUV(n, float(0.0))))).toVar();
      return point => exposure.min(2.7).mul(0.2).sub(point.xyz.length().mul(0.01).log2().mul(0.30103))
        .mul(3.321928).exp2().mul(point.w.max(0.0).sqrt());
    };
    const afterLast = (age, duration) => age.sub(duration).max(0.0).div(-0.045).exp();
    //Burning is uneven, and what flared on the way stays brighter in the wake: the same noise,
    //read at the head for its flicker and along the path for the wake's
    const uneven = (t, own) => mx_noise_float(vec3(t.mul(FLICKER_RATE), own, 0.0)).add(mx_noise_float(vec3(t.mul(FLICKER_RATE * 2.7), own, 5.0)).mul(0.5)).mul(FLICKER).add(1.0);

    const wind = height => vec3(
      height.mul(0.52).add(1.3).sin().mul(0.7).add(height.mul(1.37).sin().mul(0.45)), 0.0,
      height.mul(0.41).add(4.1).sin().mul(0.8).add(height.mul(1.13).add(2.0).sin().mul(0.4))).mul(WIND);

    const positionNode = Fn(function(){
      const row = attribute('position', 'vec3').x.toVar(), side = attribute('position', 'vec3').y;
      const info = headNode.element(int(instanceIndex).mul(2)).toVar(), more = headNode.element(int(instanceIndex).mul(2).add(1)).toVar();
      const first = int(instanceIndex).mul(POINTS * 2).toVar();
      const duration = info.y.max(0.001).toVar(), train = info.z;
      const age = clock.sub(info.x).max(0.0).toVar();

      const sample = sampler(first, duration);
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

      const shown = shownAt(n);
      //It dies away, rather than stopping at a line
      const e = shown(here).mul(smoothstep(0.0, 0.07, duration.sub(time))).toVar(), eHead = shown(head).mul(afterLast(age, duration)).toVar();

      //Wide enough for the glare to fade out in
      const far = head.xyz.length().toVar();
      const speed = path.length().div(duration).toVar();
      //Radians to a kilometre along the path, and across it
      const slant = cross(nHead, path.normalize()).length().div(far).toVar();
      const glare = pixel.mul(20.0).toVar();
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
    const throughTheAir = function(light, direction){
      light.mulAssign(S.transmittance(S.tableUV(direction, float(0.0))));
      light.mulAssign(smoothstep(0.8, 1.0, U.sunHorizonFade).oneMinus());
      light.mulAssign(smoothstep(0.0, 0.01, direction.y));
      if(data.skyCloud.cloudsEnabled) light.mulAssign(S.cloudMap(direction).a.oneMinus());
      //Each channel on its own would clip a bright one to white. Mostly keep its hue.
      const peak = max(light.x, max(light.y, light.z)).max(1e-6).toVar();
      return vec4(mix(light.div(peak).mul(aesFilmic(vec3(peak))), aesFilmic(light), mix(WHITENING.dim, WHITENING.bright, smoothstep(1.0, 4.5, peak))), 1.0);
    };
    const color = Fn(function(){
      const direction = vDirection.normalize().toVar();
      const x = vPlace.x.div(pixel).toVar(), y = vPlace.y.div(pixel).toVar();
      const since = vPlace.z.max(0.0).toVar(), train = vPlace.w;
      const e = vLight.w.max(0.0).toVar(), eHead = vHead.w.max(0.0).toVar();
      const r2 = x.mul(x).add(y.mul(y)).toVar();

      const given = vLife.x.toVar(), headTime = vLife.y, own = vLife.w.mul(97.0).toVar();
      const life = vSpeed.w.toVar();

      const beat = uneven(headTime, own).toVar();
      const here = e.mul(uneven(given, own)).toVar(), front = eHead.mul(beat).toVar();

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
      //The wake cools, spreads and frays: noise is taken away rather than multiplied in, so that
      //it comes apart into shreds
      const passed = y.max(0.0).pow2().div(-4.0).exp().toVar();
      //The soft light beside the wake gathers behind the head, or it would start at a line
      const beside = smoothstep(0.0, 14.0, y.negate()).toVar();
      //Whatever is left dies away over the second half of its life, never at a line
      const ending = smoothstep(life.mul(0.5), life, since).oneMinus().toVar();
      const cooling = since.div(-2.0 * WAKE_SECONDS).exp().mul(ending).toVar();
      const cold = since.div(WAKE_SECONDS * 4.0).clamp(0.0, 1.0).toVar();
      const shreds = mx_noise_float(vec3(given.mul(38.0), x.mul(0.22).add(own), since.mul(5.0))).toVar();
      const sway = mx_noise_float(vec3(given.mul(30.0), own, since.mul(3.0).add(9.0))).mul(cold).mul(1.1).toVar();
      const thin = here.max(0.0).sqrt().mul(0.26).add(CORE_PIXELS).min(2.8).mul(mix(1.0, 0.75, cold)).toVar();
      const wx = x.sub(sway).toVar();
      const lit = soft(here.mul(1.25)).mul(cooling).toVar();
      const wake = lit.mul(wx.mul(wx).div(thin.mul(thin).mul(-2.0)).exp()).mul(shreds.sub(0.25).mul(cold).mul(FRAY * 2.0).add(1.0).clamp(0.0, 1.6))
        .add(lit.mul(0.16).mul(wx.mul(wx).div(thin.mul(thin).mul(5.0)).add(1.0).pow(-1.2)).mul(beside)).mul(passed);

      const streak = soft(here).mul(Math.sqrt(STREAK_LIGHT)).mul(since.div(-2.0 * STREAK_SECONDS).exp()).mul(ending)
        .mul(x.mul(x).div(-2.0 * STREAK_PIXELS * STREAK_PIXELS).exp()).mul(passed);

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
      const body = soft(e).mul(2.0).mul(train).mul(Math.sqrt(TRAIN_LIGHT)).mul(patchy)
        .mul(x.mul(x).div(spread.mul(spread).mul(2.0)).add(1.0).pow(-2.0)).mul(passed)
        .mul(smoothstep(0.0, 0.3, since)).mul(ending);
      const glow = body.mul(since.div(-2.0 * TRAIN_SECONDS).exp());
      const embers = body.mul(EMBERS).mul(train).mul(since.div(life.mul(-0.5)).exp());

      const wakeBloom = smoothstep(1.5, 12.0, here).mul(WAKE_BLOOM).mul(since.div(-WAKE_SECONDS).exp()).mul(x.mul(x).div(-2.0 * 6.0 * 6.0).exp()).mul(beside);

      const light = tint(vLight.xyz, e).mul(sRGBToLinear(vec3(max(wake, streak))))
        .add(tint(vHead.xyz, eHead).mul(sRGBToLinear(vec3(point.add(pieces)))))
        .add(TRAIN_COLOR.mul(sRGBToLinear(vec3(glow))))
        .add(EMBER_COLOR.mul(sRGBToLinear(vec3(embers))))
        .add(tint(vLight.xyz, e).mul(wakeBloom)).toVar();
      return throughTheAir(light, direction);
    });

    const material = new THREE.MeshBasicNodeMaterial({transparent: true, depthWrite: false, fog: false, toneMapped: false,
      side: THREE.DoubleSide, blending: THREE.AdditiveBlending});
    material.positionNode = positionNode();
    material.fragmentNode = color();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 1;

    //Light spilt around the head by a lens or an eye, on a quad of its own so that nothing cuts it
    const gPlace = varying(vec4(0.0), 'vGlowPlace');
    const gHead = varying(vec4(0.0), 'vGlowHead');
    const gDirection = varying(vec3(0.0), 'vGlowDirection');
    const glowPosition = Fn(function(){
      const corner = attribute('position', 'vec3');
      const info = headNode.element(int(instanceIndex).mul(2)).toVar(), more = headNode.element(int(instanceIndex).mul(2).add(1)).toVar();
      const duration = info.y.max(0.001).toVar(), age = clock.sub(info.x).max(0.0).toVar(), headTime = age.min(duration).toVar();
      const sample = sampler(int(instanceIndex).mul(POINTS * 2).toVar(), duration);
      const head = sample(headTime, false), n = head.xyz.normalize().toVar();
      const path = sample(duration, false).xyz.sub(sample(float(0.0), false).xyz).toVar();
      const across = cross(n, path).toVar();
      across.divAssign(across.length().max(1e-5));
      const e = shownAt(n)(head).mul(afterLast(age, duration)).mul(uneven(headTime, more.y.mul(97.0))).toVar();
      const strong = e.max(0.01).div(2.0).log2().div(6.7).clamp(0.0, 1.2).toVar();
      const size = mix(20.0, GLOW_PIXELS, strong.min(1.0)).mul(select(e.greaterThan(0.6), 1.0, 0.0)).toVar();
      const direction = n.add(cross(across, n).mul(corner.y.mul(size).mul(pixel))).add(across.mul(corner.x.mul(size).mul(pixel))).normalize().toVar();
      const smear = path.length().div(duration).mul(cross(n, path.normalize()).length()).div(head.xyz.length().mul(pixel)).mul(SHUTTER).max(0.5);
      gPlace.assign(vec4(corner.x.mul(size), corner.y.mul(size), size, smear));
      gHead.assign(vec4(sample(headTime, true).xyz, e));
      gDirection.assign(direction);
      return vec3(direction.z.negate(), direction.y, direction.x.negate()).mul(RADIUS);
    });
    const glowColor = Fn(function(){
      const x = gPlace.x, y = gPlace.y, size = gPlace.z, e = gHead.w.max(0.0).toVar();
      const off = y.add(y.negate().clamp(0.0, gPlace.w));
      const h2 = x.mul(x).add(off.mul(off)).toVar();
      const strong = e.max(0.01).div(2.0).log2().div(6.7).clamp(0.0, 1.2).toVar();
      const reach = e.sqrt().mul(GLARE_PIXELS).clamp(1.2, 7.0).toVar();
      const halo = e.div(e.add(5.0)).mul(GLARE_LIGHT).mul(h2.div(reach.mul(reach)).add(1.0).pow(-0.8));
      const bloom = float(0.0).toVar();
      BLOOM.forEach(function([wide, share]){ bloom.addAssign(h2.div(strong.add(0.25).mul(wide).pow2().mul(-2.0)).exp().mul(share)); });
      const inside = smoothstep(0.3, 1.0, x.mul(x).add(y.mul(y)).sqrt().div(size)).oneMinus();
      const light = tint(gHead.xyz, e).mul(sRGBToLinear(vec3(halo)).add(bloom.mul(strong.mul(strong)))).mul(inside).toVar();
      return throughTheAir(light, gDirection.normalize().toVar());
    });
    const glowGeometry = new THREE.InstancedBufferGeometry();
    glowGeometry.setAttribute('position', new THREE.BufferAttribute(new Float32Array([-1, -1, 0, 1, -1, 0, 1, 1, 0, -1, 1, 0]), 3));
    glowGeometry.setIndex([0, 1, 2, 0, 2, 3]);
    glowGeometry.instanceCount = 1;
    const glowMaterial = new THREE.MeshBasicNodeMaterial({transparent: true, depthWrite: false, fog: false, toneMapped: false,
      side: THREE.DoubleSide, blending: THREE.AdditiveBlending});
    glowMaterial.positionNode = glowPosition();
    glowMaterial.fragmentNode = glowColor();
    const glows = new THREE.Mesh(glowGeometry, glowMaterial);
    glows.frustumCulled = false;
    glows.renderOrder = 1;

    //The brightest fireball lights the whole sky from where it is, through the same tables of
    //scattered light as the sun and the moon: a glow close round it, and faint blue beyond.
    const source = uniform(new THREE.Vector3(0.0, 1.0, 0.0)), sourceLight = uniform(new THREE.Vector3());
    const airColor = Fn(function(){
      const p = positionGeometry;
      const direction = vec3(p.z.negate(), p.y, p.x.negate()).normalize().toVar();
      const light = S.inscattering(source, sourceLight, float(1.0), direction, S.tableUV(direction, float(0.0))).max(0.0).toVar();
      light.mulAssign(smoothstep(-0.02, 0.01, direction.y));
      if(data.skyCloud.cloudsEnabled) light.mulAssign(S.cloudMap(direction).a.mul(-0.8).add(1.0));
      return vec4(light, 1.0);
    });
    const airMaterial = new THREE.MeshBasicNodeMaterial({transparent: true, depthWrite: false, fog: false, toneMapped: false,
      side: THREE.BackSide, blending: THREE.AdditiveBlending});
    airMaterial.fragmentNode = airColor();
    const air = this.air = new THREE.Mesh(new THREE.IcosahedronGeometry(RADIUS, 3), airMaterial);
    air.frustumCulled = false;
    //And the land. It is always in the scene, because adding a light rebuilds every material;
    //it casts no shadows, which would want a shadow map of its own.
    const lamp = this.lamp = new THREE.DirectionalLight(0xffffff, 0.0);

    const lightUp = function(t){
      let best = null, most = 0.0;
      falling.forEach(function(m){
        const age = t - m.starts;
        if(m.magnitude > LIGHTS_FROM || age < 0.0 || age > m.duration + 0.5) return;
        const at = Math.min(age / m.duration, 1.0) * (POINTS - 1), i = Math.min(Math.floor(at), POINTS - 2), k = at - i;
        const f = m.floats, from = m.offset + HEADER + i * TRACK;
        const value = c => f[from + c] + (f[from + TRACK + c] - f[from + c]) * k;
        const s = value(0), p = [0, 1, 2].map(c => f[m.offset + 2 + c] + f[m.offset + 5 + c] * s);
        const far = Math.hypot(p[0], p[1], p[2]), dying = Math.exp(-Math.max(age - m.duration, 0.0) / 0.04);
        //Its light on the way through the air, about a fifth of a magnitude an airmass
        const flux = value(1) * 1.0e4 / (far * far) * Math.pow(10.0, -0.08 * Math.min(far / Math.max(p[1], 1.0) - 1.0, 10.0)) * dying;
        if(flux > most){ most = flux; best = {p, far, color: [value(2), value(3), value(4)]}; }
      });
      if(!best || best.p[1] <= 0.0){
        lamp.intensity = 0.0;
        air.visible = false;
        return;
      }
      const flicker = 1.0 + 0.18 * Math.sin(t * 71.0) * Math.sin(t * 43.0 + 1.0);
      const moons = most / Math.pow(10.0, -0.4 * FULL_MOON.magnitude) * flicker;
      const [x, y, z] = best.p.map(v => v / best.far);
      source.value.set(x, y, z);
      sourceLight.value.fromArray(best.color).multiplyScalar(moons * FULL_MOON.air * DARK_ADAPTED);
      air.visible = true;
      //The scene's own lights are set on the encoded scale, so this is too.
      lamp.intensity = FULL_MOON.land * Math.pow(moons, 1.0 / 2.2);
      lamp.color.setRGB(...best.color).multiplyScalar(1.0 / Math.max(...best.color));
      lamp.target.position.copy(skyDirector.globalCameraPosition);
      lamp.position.set(-z, y, -x).multiplyScalar(RADIUS).add(lamp.target.position);
    };

    //Playback
    let batch = null, waiting = null, next = null, asked = 0, cursor = 0, askedRate = settings.rate, askedFaintest = settings.faintest;
    let falling = [], base = 0.0, warmUp = 3;
    const now = () => skyDirector.time;
    const ask = function(starts){
      askedRate = settings.rate;
      askedFaintest = settings.faintest;
      waiting = {id: ++asked, starts};
      worker.postMessage({
        eventType: skyDirector.EVENT_REQUEST_METEORS,
        id: asked,
        secondsIntoState: skyDirector.interpolationT - skyDirector.initialAstronomicalT + (starts - now()) * skyDirector.speed,
        duration: BATCH_SECONDS,
        speed: skyDirector.speed,
        rate: askedRate,
        faintest: askedFaintest ?? 99.0,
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
    //How much there is of one to see, roughly: all of it while it burns, then what is left of its trail
    const missed = function(m, t){
      const left = 1.0 - Math.max(t - m.starts - m.duration, 0.0) / afterglow(m);
      return left >= 1.0 ? 1.0 + Math.max(6.5 - m.magnitude, 0.0) : left * left * (m.train > FAINTEST_TRAIN ? m.train : 0.05);
    };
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
        skyDirector.scene.add(mesh, glows, air, lamp, lamp.target);
      }
      const t = now();
      //By day there is nothing to see, so nothing is asked for.
      if(settings.rate > 0.0 && skyDirector.skyState.sun.horizonFade < 1.0){
        if(settings.rate !== askedRate || settings.faintest !== askedFaintest){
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
          //With no room left, whichever would be missed least gives way
          if(falling.length >= MOST_AT_ONCE) falling.splice(falling.reduce((least, other, i) => missed(other, t) < missed(falling[least], t) ? i : least, 0), 1);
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
      geometry.instanceCount = glowGeometry.instanceCount = Math.max(falling.length, 1);
      //Drawn empty for the first few frames, so that its shader is ready before the first meteor
      air.position.copy(mesh.position);
      glows.position.copy(mesh.position);
      lightUp(t);
      mesh.visible = falling.length > 0 || warmUp-- > 0;
      if(warmUp > 0) air.visible = true;
      glows.visible = mesh.visible;
    };
    this.size = new THREE.Vector2();
  }
}
