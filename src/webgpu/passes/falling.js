//Rain, sleet and snow falling round the camera, and the splashes the rain makes. Two boxes of drops
//and flakes that wrap round it, a thick one close by and a wide one for the distance, placed by the
//vertex stage from the time alone, in real seconds however fast the sky runs. Drawn into the scene
//with ordinary depth, and only where the sky is open above: see shelter.js.
//
//Water has no colour of its own. A drop is a lens that shows what is behind it upside down, and the
//sky with it, so drops and splashes here bend a copy of the picture so far. Snow is lit like the
//white thing it is, from above.
import * as THREE from 'three/webgpu';
import {Fn, If, attribute, cameraPosition, cameraProjectionMatrix, cameraViewMatrix, cross, float, hash, mix, positionGeometry, screenSize, screenUV, select, smoothstep, texture, uniform, varyingProperty, vec2, vec3, vec4, viewportSharedTexture} from 'three/tsl';
import {fallSpeed, medianDrop, SNOW_SPEED} from '../rain-physics.js';
import {lightningGlow} from '../nodes/lightning-glow.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';
import {Shelter} from './shelter.js';
import {Flakes, TILES} from './flakes.js';

//How many there are near, further out, and furthest
const COUNTS = [58000, 40000, 44000];
//And furthest again, when it snows: flakes fill the air as far as can be seen, where rain is only grey
const MORE_SNOW = [8000, 10000, 120000];
//Meters across and high, and how much wider and higher the others are. The travel of the wind and of the fall
//wraps at so many of the near box, a whole number of each of the others, and every speed is a whole number of
//quarters of the mean, so that the wrap does not show.
const BOX = 24.0, HIGH = 16.0, WIDER = [1, 3, 8], HIGHER = [1, 3, 4], WRAP = [24, 48];
//All of them are falling by this rate, mm/h, a cloudburst or a blizzard; fewer in less. The far ones join in from FAR_FROM.
const ALL_RAIN = 24.0, ALL_SNOW = 3.0, FAR_FROM = [0.5, 8.0];
//Rain at its real speed looks slow on a screen (David, 2026-12-25)
const RUSH = 1.6;
//Half widths in meters, and the length of a streak in seconds of its fall. A far streak is several drops.
const DROPS = [0.002, 0.008, 0.02], FLAKES = [0.017, 0.036, 0.075], STREAK_SECONDS = 0.045;
//Never thinner on screen than this many pixels to each side: fainter instead
const THINNEST = 0.9;
//Wind near the ground, against wind at 10 m
const NEAR_GROUND = 0.5;
//Gusts: how much of the wind they are if nobody says, and the eddies in them that whip it about, which cross
//it as waves: [the way they run, meters long, the way they push, radians a second]. m/s at the most.
const GUSTY = 0.45, EDDIES = [[[0.8, 0.2, 0.6], 13.0, [-0.6, 0.0, 0.8], 1.7], [[-0.6, 0.45, 0.8], 8.0, [0.8, 0.0, 0.6], 2.6]], EDDY_SHARE = 0.45, MOST_EDDY = 4.5, FLAKE_EDDY = 0.45;
//How uneven the wind leaves it: sheets of rain, and gaps between them
const SHEETS = 0.3;
const RAIN_ALPHA = 0.9, SNOW_ALPHA = 1.0;
//A little over what the light there would give, or grey rain on grey land could not be seen
const BRIGHTER = 1.35, SNOW_BRIGHTER = 1.25;
//As a camera would see it, focused this many meters off: what is close is soft. Radians of blur far too close.
const FOCUS = 5.0, BLUR = 0.0016;
//Splashes: how many at once and over how many meters, seconds each lasts, droplets in each, their half
//width and how fast they leave, meters a second up and out. The ring they leave spreads this far.
const SPLASHES = 16000, SPLASH_BOX = 22.0, SPLASH_WIDER = 2.4, FAR_SPLASH = 1.7, SPLASH_SECONDS = 0.28, DROPLETS = 6, DROPLET = 0.0032, UP = [0.7, 1.8], OUT = [0.15, 0.7], RING = 0.06;
//The crown of water it throws up: meters across and high, its share of the splash's life, and pieces round it
const CROWN = 0.02, CROWN_HIGH = 0.026, CROWN_LIFE = 0.5, CROWN_SIDES = 12;
//Droplets and sides of those further out, which are a few pixels across
const FAR_DROPLETS = 2, FAR_SIDES = 5;
const GRAVITY = 9.81;

export class FallingRenderer {
  constructor(skyDirector){
    const settings = skyDirector.renderers.cloudRenderer.precipitation.weather.settings;
    const around = rainAround(skyDirector), shelter = new Shelter(skyDirector);
    //World frame from here on
    const U = {rain: uniform(new THREE.Vector3()), snow: uniform(new THREE.Vector3()), rainFall: uniform(new THREE.Vector3(0, -9, 0)), eddy: uniform(0.0), turns: uniform(new THREE.Vector2()),
      streak: uniform(0.3), seconds: uniform(0.0), splash: uniform(0.0)};
    const pixelAt = distance => distance.mul(2.0).div(cameraProjectionMatrix.element(1).y.mul(screenSize.y));
    const onScreen = q => cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(q.add(cameraPosition), 1.0)));
    const rainShare = around.rain.div(ALL_RAIN).max(0.0).sqrt().min(1.0).mul(smoothstep(0.02, 0.15, around.rain));
    const createMaterial = () => new THREE.MeshBasicNodeMaterial({transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false});
    const createMesh = function(geometry, material){
      const mesh = new THREE.Mesh(geometry, material);
      mesh.frustumCulled = false;
      mesh.renderOrder = 3;
      return mesh;
    };

    const blurAt = distance => float(FOCUS).div(distance.max(0.2)).sub(1.0).max(0.0).mul(BLUR).mul(distance);
    const picture = viewportSharedTexture();
    //The picture behind, looked at through water that bends it this way, in halves of the screen
    const through = bend => picture.sample(screenUV.add(bend).clamp(0.002, 0.998)).rgb;
    //world: the way to it from the camera. Lightning over there shines through it to us.
    const litFrom = world => around.sky.add(lightningGlow(skyDirector).onRain(vec3(world.z.negate(), world.y, world.x.negate())));
    const flakes = new Flakes(skyDirector.renderer), ice = texture(flakes.texture);

    const fallShape = function(counts){
      const count = counts.reduce((a, b) => a + b), shape = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
      const place = new Float32Array(count * 4), kind = new Float32Array(count * 4), layer = new Float32Array(count);
      for(let i = 0; i < count * 4; ++i){ place[i] = Math.random(); kind[i] = Math.random(); }
      const placed = counts.map(() => 0), turnOf = k => counts[k] ? (placed[k] + 0.5) / counts[k] : Infinity;
      for(let i = 0; i < count; ++i){
        //Each one's turn to fall is even, so the number falling follows the rate, and those of all the boxes are in
        //order of it, so that the rest need not be drawn at all
        let k = 0;
        for(let o = 1; o < counts.length; ++o) if(turnOf(o) < turnOf(k)) k = o;
        layer[i] = k;
        place[i * 4 + 3] = turnOf(k);
        ++placed[k];
      }
      shape.setAttribute('place', new THREE.InstancedBufferAttribute(place, 4));
      shape.setAttribute('kind', new THREE.InstancedBufferAttribute(kind, 4));
      shape.setAttribute('layer', new THREE.InstancedBufferAttribute(layer, 1));
      return {shape, fall(share){ shape.instanceCount = Math.max(Math.ceil(count * share), 1); }};
    };
    const all = fallShape(COUNTS), more = fallShape(MORE_SNOW);

    const vAt = varyingProperty('vec2', 'dropAt'), vLook = varyingProperty('vec4', 'dropLook'), vKind = varyingProperty('vec4', 'dropKind'), vUp = varyingProperty('vec3', 'dropUp');
    const material = createMaterial();
    material.vertexNode = Fn(function(){
      const p = attribute('place', 'vec4'), k = attribute('kind', 'vec4'), layer = attribute('layer', 'float'), far = layer.min(1.0).toVar(), byLayer = ([a, b, c]) => select(layer.lessThan(0.5), float(a), select(layer.lessThan(1.5), float(b), float(c)));
      const isFlake = k.x.lessThan(around.ice).toVar();
      const share = select(isFlake, around.rain.div(ALL_SNOW).max(0.0).sqrt().min(1.0).mul(smoothstep(0.02, 0.15, around.rain)), rainShare)
        .mul(mix(float(1.0), smoothstep(...FAR_FROM, around.rain.mul(select(isFlake, float(ALL_RAIN / ALL_SNOW), float(1.0)))), far));
      const speed = k.y.mul(3.0).floor().mul(0.25).add(0.75);
      const travel = select(isFlake, U.snow, U.rain).mul(vec3(1.0, speed, 1.0)).toVar();
      const wider = byLayer(WIDER).toVar(), box = vec3(wider.mul(BOX), byLayer(HIGHER).mul(HIGH), wider.mul(BOX)).toVar();
      const turn = U.seconds.mul(k.z.mul(20.0).floor().add(10.0).mul(Math.PI / 50.0)).add(k.w.mul(6.283)).toVar();
      const sway = select(isFlake, vec3(turn.sin(), 0.0, turn.cos()).mul(0.12), vec3(0.0));
      const q = p.xyz.mul(box).add(travel).add(sway).sub(cameraPosition).div(box).fract().sub(0.5).mul(box).toVar();
      //Eddies carry it to and fro. Each pushes across the way it runs, so nothing bunches up but by SHEETS.
      const world = q.add(cameraPosition).toVar(), pushed = vec3(0.0).toVar(), blown = vec3(0.0).toVar(), eddy = U.eddy.mul(select(isFlake, float(FLAKE_EDDY), 1.0)).toVar();
      const sheets = float(0.0).toVar();
      EDDIES.forEach(function([way, meters, push, rate], i){
        const phase = world.dot(vec3(...way)).mul(2.0 * Math.PI / meters).add(i ? U.turns.y : U.turns.x).toVar(), size = eddy.mul(i ? 0.4 : 0.6);
        pushed.addAssign(vec3(...push).mul(phase.sin().mul(size).div(rate)));
        blown.addAssign(vec3(...push).mul(phase.cos().mul(size)));
        sheets.addAssign(phase.mul(0.5).sin().mul(0.5));
      });
      q.addAssign(pushed);
      const distance = q.length().toVar(), towards = q.div(distance.max(1e-3)).toVar();
      //A streak lies along its fall; a flake faces us
      const along = select(isFlake, vec3(0.0, 1.0, 0.0), U.rainFall.mul(vec3(1.0, speed, 1.0)).add(blown).normalize()).toVar();
      const side = cross(along, towards).toVar();
      side.divAssign(side.length().max(1e-3));
      const up = select(isFlake, cross(towards, side), along);
      //Most drops are small, and a few are not
      const size = select(isFlake, k.w.mul(0.8).add(0.6), k.w.mul(k.w).mul(1.3).add(0.5)).toVar();
      const width = size.mul(select(isFlake, byLayer(FLAKES), byLayer(DROPS))).toVar(), soft = blurAt(distance).toVar();
      const shown = width.max(pixelAt(distance).mul(THINNEST)).add(soft).toVar();
      //Flakes tumble, and are thin seen from the edge
      const length = select(isFlake, shown.mul(turn.mul(2.0).cos().abs().mul(0.45).add(0.55)), U.streak.mul(speed).mul(k.z.mul(0.7).add(0.65)));
      const falls = p.w.lessThan(share.mul(sheets.mul(U.eddy.div(MOST_EDDY).min(1.0)).sub(1.0).mul(SHEETS).add(1.0))).select(1.0, 0.0);
      const corner = q.add(side.mul(positionGeometry.x.mul(shown))).add(up.mul(positionGeometry.y.mul(length))).mul(falls);
      const near = smoothstep(byLayer([0.4, BOX * 0.2, BOX * 0.8]), byLayer([1.2, BOX * 0.45, BOX * 1.4]), distance);
      const gone = smoothstep(wider.mul(BOX * 0.3), wider.mul(BOX * 0.5), distance).oneMinus();
      //What is far off is behind the rest of it
      const alpha = near.mul(gone).mul(around.throughRain(distance)).mul(width.div(shown).pow(select(isFlake, 0.35, 0.5))).mul(select(isFlake, float(SNOW_ALPHA), float(RAIN_ALPHA))).mul(shelter.open(q));
      vAt.assign(positionGeometry.xy);
      //z is how it is turned in its own plane, w how out of focus, in mips
      vKind.assign(vec4(select(isFlake, 1.0, 0.0), k.w, turn.mul(0.5), soft.div(width).add(1.0).log2().mul(3.0)));
      vLook.assign(vec4(skyToneMap(litFrom(towards).mul(select(isFlake, float(SNOW_BRIGHTER), float(BRIGHTER)))), alpha));
      //How far up each way across the picture of a flake points: along x, along y, and towards us
      vUp.assign(vec3(side.y, up.y, towards.y.negate()));
      //Those not falling are all in one point
      return onScreen(corner);
    })();
    material.fragmentNode = Fn(function(){
      const color = vec3(0.0).toVar(), alpha = float(0.0).toVar();
      If(vKind.x.lessThan(0.5), function(){
        const x = vAt.x, seed = vKind.y.mul(40.0);
        //Drops wobble as they fall, which leaves a streak uneven along its length (Garg and Nayar 2006)
        const wobble = vAt.y.mul(seed.mul(0.3).add(6.0)).add(seed).sin().mul(vAt.y.mul(17.0).sub(seed).sin()).mul(0.3).add(0.8);
        alpha.assign(x.mul(x).mul(-3.5).exp().sub(0.03).max(0.0).mul(smoothstep(0.0, 0.7, vAt.y.abs().oneMinus())).mul(wobble));
        //Falling past, it smears what it shows from top to bottom
        const across = x.mul(-0.2);
        const behind = through(vec2(across, -0.2)).add(through(vec2(across, 0.12))).mul(0.5);
        const glint = x.sub(0.25).mul(4.0).pow2().negate().exp().mul(0.35);
        color.assign(mix(behind, vLook.rgb, x.mul(x).mul(0.4).add(0.4)).add(vLook.rgb.mul(glint)));
      }).Else(function(){
        const c = vKind.z.cos().toVar(), d = vKind.z.sin().toVar();
        const turned = vec2(vAt.x.mul(c).sub(vAt.y.mul(d)), vAt.x.mul(d).add(vAt.y.mul(c))).toVar();
        const which = vKind.y.mul(TILES * TILES * 7.0).floor().mod(TILES * TILES), tile = vec2(which.mod(TILES), which.div(TILES).floor());
        const at = tile.add(turned.mul(0.49).add(0.5).clamp(0.01, 0.99)).div(TILES);
        const sharp = ice.sample(at).toVar(), blurred = ice.sample(at).level(vKind.w.add(2.0));
        const there = mix(sharp, blurred, smoothstep(0.3, 1.5, vKind.w)).toVar();
        const n = there.xy.mul(2.0).sub(1.0).toVar();
        const facing = vec3(n.x.mul(c).add(n.y.mul(d)), n.y.mul(c).sub(n.x.mul(d)), n.dot(n).oneMinus().max(0.0).sqrt());
        //Lit by the sky above and a little by the land below, dim deep in the clump. Ice lets much of it through.
        const lit = facing.dot(vUp).mul(0.45).add(0.75).mul(there.z.mul(0.7).add(0.5));
        color.assign(vLook.rgb.mul(lit));
        //Small in the picture, the lace fills in
        alpha.assign(there.a.mul(1.5).min(1.0).mul(smoothstep(0.85, 1.0, vAt.length()).oneMinus()));
      });
      alpha.mulAssign(vLook.a);
      return vec4(color.mul(alpha), alpha);
    })();
    const falling = new THREE.Group(), moreSnow = createMesh(more.shape, material);
    falling.add(createMesh(all.shape, material), moreSnow);

    //Each splash: a crown of water that opens and falls back, droplets thrown up on their own arcs, and a
    //ripple. part is -1 for the crown, 0 for the ripple, and then the droplets.
    const quad = new THREE.PlaneGeometry(2, 2);
    const splashShape = function(far, droplets, sides){
      const parts = droplets + 1, around = sides + 1, corners = new Float32Array((parts * 4 + around * 2) * 3), part = new Float32Array(parts * 4 + around * 2), index = [];
      for(let i = 0; i < parts; ++i){
        corners.set(quad.attributes.position.array, i * 12);
        part.fill(i, i * 4, i * 4 + 4);
        quad.index.array.forEach(v => { index.push(v + i * 4); });
      }
      for(let i = 0; i < around; ++i){
        const v = parts * 4 + i * 2, angle = i / sides * 2.0 * Math.PI;
        //x and z the way out, y 0 at the ground and 1 at the rim, some points higher than others
        const high = 0.75 + 0.2 * Math.cos(angle * sides * 0.5) + 0.15 * Math.sin(angle * 3.0 + 1.0);
        corners.set([Math.cos(angle), 0, Math.sin(angle), Math.cos(angle), high, Math.sin(angle)], v * 3);
        part.fill(-1, v, v + 2);
        if(i < sides) index.push(v, v + 1, v + 2, v + 1, v + 3, v + 2);
      }
      const shape = new THREE.InstancedBufferGeometry();
      shape.setAttribute('position', new THREE.BufferAttribute(corners, 3));
      shape.setAttribute('part', new THREE.BufferAttribute(part, 1));
      shape.setIndex(index);
      //Even ones are near and odd ones far
      const seed = new Float32Array(SPLASHES);
      for(let i = 0; i < SPLASHES / 2; ++i){ seed[i * 2] = i * 2 + far; seed[i * 2 + 1] = Math.random(); }
      shape.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 2));
      return shape;
    };
    const splashShapes = [splashShape(0, DROPLETS, CROWN_SIDES), splashShape(1, FAR_DROPLETS, FAR_SIDES)];
    const vPart = varyingProperty('vec4', 'splashPart'), vOut = varyingProperty('vec3', 'splashOut');
    const splashMaterial = createMaterial();
    splashMaterial.vertexNode = Fn(function(){
      const seed = attribute('seed', 'vec2'), part = attribute('part', 'float');
      //Each time round it lands somewhere else
      const clock = U.splash.add(seed.y).toVar(), age = clock.fract().toVar();
      const luck = n => hash(seed.x.mul(17.0).add(clock.floor().mul(7919.0)).add(n));
      //Every other one is further out, and bigger, for it stands for several
      const isFar = seed.x.mod(2.0).greaterThan(0.5).toVar(), box = select(isFar, float(SPLASH_BOX * SPLASH_WIDER), float(SPLASH_BOX)).toVar(), bigger = select(isFar, float(FAR_SPLASH), 1.0).toVar();
      const across = vec2(luck(1), luck(2)).mul(box).sub(cameraPosition.xz).div(box).fract().sub(0.5).mul(box).toVar();
      const land = shelter.landing(across).toVar(), distance = land.xyz.length().toVar();
      const falls = seed.x.add(0.5).div(SPLASHES).lessThan(rainShare.mul(around.ice.oneMinus())).and(land.w.greaterThan(0.5)).select(1.0, 0.0);
      const isRing = part.lessThan(0.5).toVar(), seconds = age.mul(SPLASH_SECONDS).toVar();
      const way = part.add(luck(3)).mul(6.283 / DROPLETS).toVar(), force = hash(seed.x.mul(3.0).add(part.mul(101.0))).toVar();
      const rise = seconds.mul(mix(UP[0], UP[1], force)).sub(seconds.mul(seconds).mul(GRAVITY / 2.0));
      const out = vec2(way.cos(), way.sin()).mul(seconds.mul(mix(OUT[0], OUT[1], luck(part.add(9.0)))));
      const at = land.xyz.add(vec3(out.x, rise, out.y).mul(select(isRing, 0.0, 1.0))).toVar();
      const towards = at.div(at.length().max(1e-3)).toVar(), side = cross(vec3(0.0, 1.0, 0.0), towards).normalize().toVar(), up = cross(towards, side);
      const shown = pixelAt(distance).mul(THINNEST).max(force.mul(force).mul(0.9).add(0.45).mul(DROPLET).mul(bigger)).toVar(), c = positionGeometry;
      const droplet = side.mul(c.x.mul(shown)).add(up.mul(c.y.mul(shown)));
      const ring = vec3(c.x, 0.0, c.y).mul(age.sqrt().mul(RING).mul(bigger));
      //The crown opens, leans outwards, and is gone before the droplets land
      const isCrown = part.lessThan(-0.5).toVar(), t = age.div(CROWN_LIFE).min(1.0).toVar(), big = luck(5).mul(0.7).add(0.65).mul(bigger).toVar();
      const height = t.mul(t.oneMinus()).mul(4.0).mul(CROWN_HIGH).mul(big).mul(c.y);
      const wide = t.sqrt().mul(0.65).add(0.35).mul(CROWN).mul(big).add(height.mul(0.5));
      const crown = vec3(c.x.mul(wide), height, c.z.mul(wide));
      //A little nearer than the ground it lies on
      const q = select(isCrown, land.xyz.add(crown), at.add(select(isRing, ring, droplet))).mul(0.995).mul(falls);
      const fade = smoothstep(box.mul(0.25), box.mul(0.5), distance).oneMinus().mul(select(isFar, smoothstep(SPLASH_BOX * 0.2, SPLASH_BOX * 0.4, distance), smoothstep(0.3, 0.8, distance))).toVar();
      const thin = bigger.mul(CROWN).div(pixelAt(distance).mul(2.0)).min(1.0);
      fade.mulAssign(select(isCrown, t.oneMinus().sqrt().mul(thin), select(isRing, age.oneMinus().mul(thin), age.oneMinus().sqrt().mul(bigger.mul(DROPLET).div(shown).sqrt()))));
      vAt.assign(select(isCrown, vec2(c.y, 0.0), c.xy));
      //x which part; y and z the way to us along the ground, for the ripple
      vPart.assign(vec4(part, towards.x.negate(), towards.z.negate(), 0.0));
      //How squarely the crown's wall faces us
      vOut.assign(vec3(c.x, 0.0, c.z));
      vLook.assign(vec4(skyToneMap(litFrom(towards).mul(BRIGHTER)), fade));
      return onScreen(q);
    })();
    splashMaterial.fragmentNode = Fn(function(){
      const color = vec3(0.0).toVar(), alpha = float(0.0).toVar(), r = vAt.length().toVar();
      If(vPart.x.lessThan(-0.5), function(){
        //A sheet of water: clear where it faces us, and all sky at its edges and along its thick rim
        const edge = vOut.x.mul(vPart.y).add(vOut.z.mul(vPart.z)).abs().oneMinus().toVar(), rim = smoothstep(0.55, 0.95, vAt.x);
        const shine = edge.mul(edge).mul(0.6).add(rim.mul(0.5)).add(0.12).min(1.0).toVar();
        color.assign(mix(through(vec2(vOut.x.mul(0.06), 0.09)), vLook.rgb, shine));
        alpha.assign(shine.mul(0.75).add(0.25));
      }).ElseIf(vPart.x.lessThan(0.5), function(){
        //A ripple tips the light: bright on the slope that faces the far sky, dark on the other
        const wave = r.sub(0.72).mul(14.0).toVar(), slope = wave.sin().mul(wave.mul(wave).mul(-0.12).exp());
        const tip = vAt.x.mul(vPart.y).add(vAt.y.mul(vPart.z)).div(r.max(0.05)).mul(slope).toVar();
        color.assign(vLook.rgb.mul(select(tip.greaterThan(0.0), 1.0, 0.0)));
        alpha.assign(tip.abs().mul(0.4).mul(smoothstep(0.9, 1.0, r).oneMinus()));
      }).Else(function(){
        //A ball of water: the picture upside down, dark towards the top where it shows the land, a glint of sky
        const round = smoothstep(0.8, 1.0, r).oneMinus();
        const glint = vAt.sub(vec2(-0.25, 0.4)).length().mul(3.0).pow2().negate().exp();
        color.assign(mix(through(vAt.mul(-0.2)), vLook.rgb, vAt.y.mul(-0.3).add(0.45).clamp(0.1, 0.8)).add(vLook.rgb.mul(glint)));
        alpha.assign(round);
      });
      alpha.mulAssign(vLook.a);
      return vec4(color.mul(alpha), alpha);
    })();
    const splashes = new THREE.Group();
    splashShapes.forEach(shape => { splashes.add(createMesh(shape, splashMaterial)); });
    Object.assign(this, {falling, splashes, shelter});

    const wind = new THREE.Vector3(), velocity = new THREE.Vector3(), lean = new THREE.Vector2();
    const wrap = (v, size) => v - Math.floor(v / size) * size;
    const move = function(travel, seconds){
      travel.addScaledVector(velocity, seconds);
      travel.set(wrap(travel.x, BOX * WRAP[0]), wrap(travel.y, HIGH * WRAP[1]), wrap(travel.z, BOX * WRAP[0]));
    };
    const standing = around.standOn(shelter.landing), gust = new THREE.Vector3(), moved = new THREE.Vector2();
    let clock = 0.0;
    let inScene = false, last = 0.0;
    this.tick = function(t){
      const seconds = Math.min(Math.max(t - last, 0.0) * 0.001, 0.1);
      last = t;
      falling.visible = around.falling;
      splashes.visible = around.falling && around.ice.value < 1.0;
      if(!around.falling) return;
      if(!inScene){
        inScene = true;
        flakes.bake();
        skyDirector.scene.add(falling, splashes);
      }
      //Sky frame x north, y west, to the world's
      wind.set(-settings.wind.y, 0.0, -settings.wind.x).multiplyScalar(NEAR_GROUND);
      const speed = fallSpeed(medianDrop(Math.max(settings.rain, 0.3))) * RUSH;
      //Snow leans far more than rain. One map serves both, slanted for whichever there is more of.
      lean.set(wind.x, wind.z).divideScalar(around.ice.value > 0.5 ? SNOW_SPEED : speed);
      shelter.tick(t, lean);
      //Gusts come and go, and swing round. Never the same twice in a few minutes.
      clock = (clock + seconds) % 10000.0;
      const blows = settings.wind.length(), extra = Math.min(Math.max(settings.gust - blows, GUSTY * blows), 16.0) * NEAR_GROUND;
      const rises = Math.sin(clock * 0.61) * 0.5 + Math.sin(clock * 1.37 + 1.0) * 0.3 + Math.sin(clock * 2.9 + 4.0) * 0.2;
      const swings = Math.sin(clock * 0.43 + 2.0) * 0.5 + Math.sin(clock * 1.13) * 0.3 + Math.sin(clock * 2.3 + 5.0) * 0.2;
      if(blows > 0.01){
        gust.copy(wind).normalize();
        gust.set(gust.x * rises - gust.z * swings, 0.0, gust.z * rises + gust.x * swings).multiplyScalar(extra);
      }
      else gust.set(0.0, 0.0, 0.0);
      wind.add(gust);
      U.eddy.value = Math.min((blows * NEAR_GROUND + extra) * EDDY_SHARE, MOST_EDDY);
      U.turns.value.set((U.turns.value.x + seconds * EDDIES[0][3]) % (4.0 * Math.PI), (U.turns.value.y + seconds * EDDIES[1][3]) % (4.0 * Math.PI));
      standing(skyDirector.globalCameraPosition, moved.set(wind.x * seconds, wind.z * seconds));
      const share = Math.sqrt(Math.min(around.most / (around.ice.value > 0.0 ? ALL_SNOW : ALL_RAIN), 1.0));
      all.fall(share);
      more.fall(share);
      moreSnow.visible = around.ice.value > 0.0;
      splashShapes.forEach(shape => { shape.instanceCount = Math.max(Math.ceil(SPLASHES / 2 * share), 1); });
      velocity.copy(wind).setY(-speed);
      U.rainFall.value.copy(velocity);
      U.streak.value = 0.5 * STREAK_SECONDS * velocity.length();
      move(U.rain.value, seconds);
      velocity.copy(wind).setY(-SNOW_SPEED);
      move(U.snow.value, seconds);
      U.seconds.value = (U.seconds.value + seconds) % 100.0;
      U.splash.value = (U.splash.value + seconds / SPLASH_SECONDS) % 1000.0;
    };
  }
}
