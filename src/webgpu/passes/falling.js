//Rain, sleet and snow falling round the camera, and the splashes the rain makes. Two boxes of drops
//and flakes that wrap round it, a thick one close by and a wide one for the distance, placed by the
//vertex stage from the time alone, in real seconds however fast the sky runs. Drawn into the scene
//with ordinary depth, and only where the sky is open above: see shelter.js.
import * as THREE from 'three/webgpu';
import {Fn, attribute, cameraPosition, cameraProjectionMatrix, cameraViewMatrix, cross, float, hash, mix, positionGeometry, screenSize, select, smoothstep, uniform, varyingProperty, vec2, vec3, vec4} from 'three/tsl';
import {fallSpeed, medianDrop, SNOW_SPEED} from '../rain-physics.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';
import {Shelter} from './shelter.js';

const NEAR_COUNT = 40000, FAR_COUNT = 36000;
//Meters across and high, and how much wider the far box is. The travel of the wind and of the fall
//wraps at WRAP far boxes, and every speed is a whole number of quarters of the mean, so that the wrap
//does not show.
const BOX = 24.0, HIGH = 16.0, WIDER = 3, WRAP = 4;
//All of them are falling by this rate, mm/h; fewer in less. The far ones join in from FAR_FROM.
const ALL_RAIN = 10.0, ALL_SNOW = 1.0, FAR_FROM = [0.5, 8.0];
//Rain at its real speed looks slow on a screen (David, 2026-12-25)
const RUSH = 1.6;
//Half widths in meters, and the length of a streak in seconds of its fall. A far streak is several drops.
const DROP = 0.002, FAR_DROP = 0.008, FLAKE = 0.011, STREAK_SECONDS = 0.045;
//Never thinner on screen than this many pixels to each side: fainter instead
const THINNEST = 0.9;
//Wind near the ground, against wind at 10 m
const NEAR_GROUND = 0.5;
const BRIGHTER = 1.5, RAIN_ALPHA = 0.6, SNOW_ALPHA = 0.95;
//Splashes: how many at once and over how many meters, seconds each lasts, droplets in each, their half
//width and how fast they leave, meters a second up and out. The ring they leave spreads this far.
const SPLASHES = 9000, SPLASH_BOX = 22.0, SPLASH_SECONDS = 0.28, DROPLETS = 6, DROPLET = 0.0032, UP = [0.7, 1.8], OUT = [0.15, 0.7], RING = 0.045;
const SPLASH_ALPHA = 1.0;
const GRAVITY = 9.81;

export class FallingRenderer {
  constructor(skyDirector){
    const settings = skyDirector.renderers.cloudRenderer.precipitation.weather.settings;
    const around = rainAround(skyDirector), shelter = new Shelter(skyDirector);
    //World frame from here on
    const U = {rain: uniform(new THREE.Vector3()), snow: uniform(new THREE.Vector3()), rainWay: uniform(new THREE.Vector3(0, -1, 0)),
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

    const COUNT = NEAR_COUNT + FAR_COUNT;
    const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
    const place = new Float32Array(COUNT * 4), kind = new Float32Array(COUNT * 4), layer = new Float32Array(COUNT);
    for(let i = 0; i < COUNT * 4; ++i){ place[i] = Math.random(); kind[i] = Math.random(); }
    for(let i = 0; i < COUNT; ++i){
      const far = i >= NEAR_COUNT;
      layer[i] = far ? 1 : 0;
      //Each one's turn to fall is even, so the number falling follows the rate
      place[i * 4 + 3] = far ? (i - NEAR_COUNT + 0.5) / FAR_COUNT : (i + 0.5) / NEAR_COUNT;
    }
    geometry.setAttribute('place', new THREE.InstancedBufferAttribute(place, 4));
    geometry.setAttribute('kind', new THREE.InstancedBufferAttribute(kind, 4));
    geometry.setAttribute('layer', new THREE.InstancedBufferAttribute(layer, 1));
    geometry.instanceCount = COUNT;

    const vAt = varyingProperty('vec2', 'dropAt'), vLook = varyingProperty('vec4', 'dropLook'), vKind = varyingProperty('vec2', 'dropKind');
    const material = createMaterial();
    material.vertexNode = Fn(function(){
      const p = attribute('place', 'vec4'), k = attribute('kind', 'vec4'), far = attribute('layer', 'float');
      const isFlake = k.x.lessThan(around.ice).toVar();
      const share = select(isFlake, around.rain.div(ALL_SNOW).max(0.0).sqrt().min(1.0).mul(smoothstep(0.02, 0.15, around.rain)), rainShare)
        .mul(mix(float(1.0), smoothstep(...FAR_FROM, around.rain.mul(select(isFlake, float(ALL_RAIN / ALL_SNOW), float(1.0)))), far));
      const speed = k.y.mul(3.0).floor().mul(0.25).add(0.75);
      const travel = select(isFlake, U.snow, U.rain).mul(vec3(1.0, speed, 1.0)).toVar();
      const wider = mix(1.0, WIDER, far), box = vec3(BOX, HIGH, BOX).mul(wider).toVar();
      const turn = U.seconds.mul(k.z.mul(20.0).floor().add(10.0).mul(Math.PI / 50.0)).add(k.w.mul(6.283)).toVar();
      const sway = select(isFlake, vec3(turn.sin(), 0.0, turn.cos()).mul(0.12), vec3(0.0));
      const q = p.xyz.mul(box).add(travel).add(sway).sub(cameraPosition).div(box).fract().sub(0.5).mul(box).toVar();
      const distance = q.length().toVar(), towards = q.div(distance.max(1e-3)).toVar();
      //A streak lies along its fall; a flake faces us
      const along = select(isFlake, vec3(0.0, 1.0, 0.0), U.rainWay).toVar();
      const side = cross(along, towards).toVar();
      side.divAssign(side.length().max(1e-3));
      const up = select(isFlake, cross(towards, side), along);
      const width = select(isFlake, k.w.mul(0.8).add(0.6).mul(FLAKE), mix(DROP, FAR_DROP, far)).toVar(), shown = width.max(pixelAt(distance).mul(THINNEST)).toVar();
      //Flakes tumble, and are thin seen from the edge
      const length = select(isFlake, shown.mul(turn.mul(2.0).cos().abs().mul(0.45).add(0.55)), U.streak.mul(speed));
      const falls = p.w.lessThan(share).select(1.0, 0.0);
      const corner = q.add(side.mul(positionGeometry.x.mul(shown))).add(up.mul(positionGeometry.y.mul(length))).mul(falls);
      const near = mix(smoothstep(0.4, 1.2, distance), smoothstep(BOX * 0.2, BOX * 0.45, distance), far);
      const gone = smoothstep(wider.mul(BOX * 0.3), wider.mul(BOX * 0.5), distance).oneMinus();
      const alpha = near.mul(gone).mul(width.div(shown).sqrt()).mul(select(isFlake, float(SNOW_ALPHA), float(RAIN_ALPHA))).mul(shelter.open(q));
      vAt.assign(positionGeometry.xy);
      vKind.assign(vec2(select(isFlake, 1.0, 0.0), k.w));
      vLook.assign(vec4(skyToneMap(around.sky.mul(BRIGHTER)), alpha));
      //Those not falling are all in one point
      return onScreen(corner);
    })();
    material.fragmentNode = Fn(function(){
      //Drops wobble as they fall, which leaves a streak uneven along its length (Garg and Nayar 2006)
      const wobble = vAt.y.mul(vKind.y.mul(9.0).add(7.0)).add(vKind.y.mul(40.0)).sin().mul(0.25).add(0.75);
      const streak = smoothstep(0.0, 0.8, vAt.x.abs().oneMinus()).mul(smoothstep(0.0, 0.5, vAt.y.abs().oneMinus())).mul(wobble);
      //Flakes are clumps, not discs
      const angle = vAt.y.atan(vAt.x), clump = angle.mul(3.0).add(vKind.y.mul(20.0)).sin().mul(0.13).add(angle.mul(5.0).add(vKind.y.mul(50.0)).sin().mul(0.1));
      const flake = smoothstep(0.35, 0.95, vAt.length().add(clump)).oneMinus();
      const alpha = mix(streak, flake, vKind.x).mul(vLook.a).toVar();
      return vec4(vLook.rgb.mul(alpha), alpha);
    })();
    const falling = createMesh(geometry, material);

    //Each splash: droplets thrown up on their own arcs, and a flat ring that spreads. part is 0 for the ring.
    const quad = new THREE.PlaneGeometry(2, 2), parts = DROPLETS + 1;
    const corners = new Float32Array(parts * 4 * 3), part = new Float32Array(parts * 4), index = [];
    for(let i = 0; i < parts; ++i){
      corners.set(quad.attributes.position.array, i * 12);
      part.fill(i, i * 4, i * 4 + 4);
      quad.index.array.forEach(v => { index.push(v + i * 4); });
    }
    const splashGeometry = new THREE.InstancedBufferGeometry();
    splashGeometry.setAttribute('position', new THREE.BufferAttribute(corners, 3));
    splashGeometry.setAttribute('part', new THREE.BufferAttribute(part, 1));
    splashGeometry.setIndex(index);
    const seed = new Float32Array(SPLASHES * 2);
    for(let i = 0; i < SPLASHES; ++i){ seed[i * 2] = i; seed[i * 2 + 1] = Math.random(); }
    splashGeometry.setAttribute('seed', new THREE.InstancedBufferAttribute(seed, 2));
    splashGeometry.instanceCount = SPLASHES;
    const vRing = varyingProperty('float', 'splashRing');
    const splashMaterial = createMaterial();
    splashMaterial.vertexNode = Fn(function(){
      const seed = attribute('seed', 'vec2'), part = attribute('part', 'float');
      //Each time round it lands somewhere else
      const clock = U.splash.add(seed.y).toVar(), age = clock.fract().toVar();
      const luck = n => hash(seed.x.mul(17.0).add(clock.floor().mul(7919.0)).add(n));
      const across = vec2(luck(1), luck(2)).mul(SPLASH_BOX).sub(cameraPosition.xz).div(SPLASH_BOX).fract().sub(0.5).mul(SPLASH_BOX).toVar();
      const land = shelter.landing(across).toVar(), distance = land.xyz.length().toVar();
      const falls = seed.x.add(0.5).div(SPLASHES).lessThan(rainShare.mul(around.ice.oneMinus())).and(land.w.greaterThan(0.5)).select(1.0, 0.0);
      const isRing = part.lessThan(0.5).toVar(), seconds = age.mul(SPLASH_SECONDS).toVar();
      const way = part.add(luck(3)).mul(6.283 / DROPLETS).toVar(), force = hash(seed.x.mul(3.0).add(part.mul(101.0))).toVar();
      const rise = seconds.mul(mix(UP[0], UP[1], force)).sub(seconds.mul(seconds).mul(GRAVITY / 2.0));
      const out = vec2(way.cos(), way.sin()).mul(seconds.mul(mix(OUT[0], OUT[1], luck(part.add(9.0)))));
      const at = land.xyz.add(vec3(out.x, rise, out.y).mul(select(isRing, 0.0, 1.0))).toVar();
      const towards = at.div(at.length().max(1e-3)).toVar(), side = cross(vec3(0.0, 1.0, 0.0), towards).normalize().toVar(), up = cross(towards, side);
      const shown = pixelAt(distance).mul(THINNEST).max(DROPLET).toVar(), c = positionGeometry;
      const droplet = side.mul(c.x.mul(shown)).add(up.mul(c.y.mul(shown)));
      const ring = vec3(c.x, 0.0, c.y).mul(age.sqrt().mul(RING));
      //A little nearer than the ground it lies on
      const q = at.add(select(isRing, ring, droplet)).mul(0.995).mul(falls);
      const fade = age.oneMinus().mul(smoothstep(SPLASH_BOX * 0.25, SPLASH_BOX * 0.5, distance).oneMinus()).mul(smoothstep(0.3, 0.8, distance));
      const alpha = fade.mul(select(isRing, float(0.45), DROPLET / 1.0).mul(select(isRing, float(1.0), shown.reciprocal())).sqrt());
      vAt.assign(c.xy);
      vRing.assign(select(isRing, 1.0, 0.0));
      vLook.assign(vec4(skyToneMap(around.sky.mul(BRIGHTER)), alpha.mul(SPLASH_ALPHA)));
      return onScreen(q);
    })();
    splashMaterial.fragmentNode = Fn(function(){
      const r = vAt.length().toVar();
      const ring = smoothstep(0.55, 0.8, r).mul(smoothstep(0.8, 1.0, r).oneMinus()), dot = smoothstep(0.3, 1.0, r).oneMinus();
      const alpha = mix(dot, ring, vRing).mul(vLook.a).toVar();
      return vec4(vLook.rgb.mul(alpha), alpha);
    })();
    const splashes = createMesh(splashGeometry, splashMaterial);
    Object.assign(this, {falling, splashes, shelter});

    const wind = new THREE.Vector3(), velocity = new THREE.Vector3(), lean = new THREE.Vector2();
    const wrap = (v, size) => v - Math.floor(v / size) * size;
    const move = function(travel, seconds){
      travel.addScaledVector(velocity, seconds);
      travel.set(wrap(travel.x, BOX * WIDER), wrap(travel.y, HIGH * WIDER * WRAP), wrap(travel.z, BOX * WIDER));
    };
    let inScene = false, last = 0.0;
    this.tick = function(t){
      const seconds = Math.min(Math.max(t - last, 0.0) * 0.001, 0.1);
      last = t;
      falling.visible = around.falling;
      splashes.visible = around.falling && around.ice.value < 1.0;
      if(!around.falling) return;
      if(!inScene){
        inScene = true;
        skyDirector.scene.add(falling, splashes);
      }
      //Sky frame x north, y west, to the world's
      wind.set(-settings.wind.y, 0.0, -settings.wind.x).multiplyScalar(NEAR_GROUND);
      const speed = fallSpeed(medianDrop(Math.max(settings.rain, 0.3))) * RUSH;
      //Snow leans far more than rain. One map serves both, slanted for whichever there is more of.
      lean.set(wind.x, wind.z).divideScalar(around.ice.value > 0.5 ? SNOW_SPEED : speed);
      shelter.tick(t, lean);
      velocity.copy(wind).setY(-speed);
      U.rainWay.value.copy(velocity).normalize();
      U.streak.value = 0.5 * STREAK_SECONDS * velocity.length();
      move(U.rain.value, seconds);
      velocity.copy(wind).setY(-SNOW_SPEED);
      move(U.snow.value, seconds);
      U.seconds.value = (U.seconds.value + seconds) % 100.0;
      U.splash.value = (U.splash.value + seconds / SPLASH_SECONDS) % 1000.0;
    };
  }
}
