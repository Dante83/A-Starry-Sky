//Rain, sleet and snow falling round the camera. One box of drops and flakes that wraps round it,
//placed by the vertex stage from the time alone, in real seconds however fast the sky runs. Drawn
//into the scene with ordinary depth, so walls and trees hide what falls behind them. It falls through
//roofs: nothing here knows about them yet.
import * as THREE from 'three/webgpu';
import {Fn, attribute, cameraPosition, cameraProjectionMatrix, cameraViewMatrix, cross, float, mix, positionGeometry, screenSize, select, smoothstep, uniform, varyingProperty, vec3, vec4} from 'three/tsl';
import {fallSpeed, medianDrop, SNOW_SPEED} from '../rain-physics.js';
import {rainAround} from '../nodes/rain-around.js';
import {skyToneMap} from '../nodes/tonemap.js';

const COUNT = 24000;
//Meters across and high. The travel of the wind and of the fall wraps at WRAP boxes, and every
//speed is a whole number of quarters of the mean, so that the wrap does not show.
const BOX = 24.0, HIGH = 16.0, WRAP = 4;
//All of them are falling by this rate, mm/h; fewer in less
const ALL_RAIN = 14.0, ALL_SNOW = 1.0;
//Half widths in meters, and the length of a streak in seconds of its fall
const DROP = 0.002, FLAKE = 0.011, STREAK_SECONDS = 0.05;
//Never thinner on screen than this many pixels to each side: fainter instead
const THINNEST = 0.9;
//Wind near the ground, against wind at 10 m
const NEAR_GROUND = 0.5;
const BRIGHTER = 1.5, RAIN_ALPHA = 0.6, SNOW_ALPHA = 0.95;

export class FallingRenderer {
  constructor(skyDirector){
    const settings = skyDirector.renderers.cloudRenderer.precipitation.weather.settings;
    const around = rainAround(skyDirector);
    //World frame from here on
    const U = {rain: uniform(new THREE.Vector3()), snow: uniform(new THREE.Vector3()), rainWay: uniform(new THREE.Vector3(0, -1, 0)),
      streak: uniform(0.3), seconds: uniform(0.0)};
    const geometry = new THREE.InstancedBufferGeometry().copy(new THREE.PlaneGeometry(2, 2));
    const place = new Float32Array(COUNT * 4), kind = new Float32Array(COUNT * 4);
    for(let i = 0; i < COUNT * 4; ++i){ place[i] = Math.random(); kind[i] = Math.random(); }
    //Each one's turn to fall is even, so the number falling follows the rate
    for(let i = 0; i < COUNT; ++i) place[i * 4 + 3] = (i + 0.5) / COUNT;
    geometry.setAttribute('place', new THREE.InstancedBufferAttribute(place, 4));
    geometry.setAttribute('kind', new THREE.InstancedBufferAttribute(kind, 4));
    geometry.instanceCount = COUNT;

    const vAt = varyingProperty('vec2', 'dropAt'), vLook = varyingProperty('vec4', 'dropLook'), vFlake = varyingProperty('float', 'dropFlake');
    const material = new THREE.MeshBasicNodeMaterial({transparent: true, premultipliedAlpha: true, depthWrite: false, side: THREE.DoubleSide, fog: false, toneMapped: false});
    material.vertexNode = Fn(function(){
      const p = attribute('place', 'vec4'), k = attribute('kind', 'vec4');
      const isFlake = k.x.lessThan(around.ice).toVar();
      const share = select(isFlake, around.rain.div(ALL_SNOW), around.rain.div(ALL_RAIN)).max(0.0).sqrt().min(1.0).mul(smoothstep(0.02, 0.15, around.rain));
      const speed = k.y.mul(3.0).floor().mul(0.25).add(0.75);
      const travel = select(isFlake, U.snow, U.rain).mul(vec3(1.0, speed, 1.0)).toVar();
      const box = vec3(BOX, HIGH, BOX);
      const turn = U.seconds.mul(k.z.mul(20.0).floor().add(10.0).mul(Math.PI / 50.0)).add(k.w.mul(6.283));
      const sway = select(isFlake, vec3(turn.sin(), 0.0, turn.cos()).mul(0.12), vec3(0.0));
      const q = p.xyz.mul(box).add(travel).add(sway).sub(cameraPosition).div(box).fract().sub(0.5).mul(box).toVar();
      const distance = q.length().toVar(), towards = q.div(distance.max(1e-3)).toVar();
      //A streak lies along its fall; a flake faces us
      const along = select(isFlake, vec3(0.0, 1.0, 0.0), U.rainWay).toVar();
      const side = cross(along, towards).toVar();
      side.divAssign(side.length().max(1e-3));
      const up = select(isFlake, cross(towards, side), along);
      const pixel = distance.mul(2.0).div(cameraProjectionMatrix.element(1).y.mul(screenSize.y)).toVar();
      const width = select(isFlake, k.w.mul(0.8).add(0.6).mul(FLAKE), float(DROP)).toVar(), shown = width.max(pixel.mul(THINNEST)).toVar();
      const length = select(isFlake, shown, U.streak.mul(speed));
      const falls = p.w.lessThan(share).select(1.0, 0.0);
      const corner = q.add(side.mul(positionGeometry.x.mul(shown))).add(up.mul(positionGeometry.y.mul(length))).mul(falls);
      const near = smoothstep(0.4, 1.2, distance), far = smoothstep(BOX * 0.25, HIGH * 0.5, distance).oneMinus();
      const alpha = near.mul(far).mul(width.div(shown).sqrt()).mul(select(isFlake, float(SNOW_ALPHA), float(RAIN_ALPHA)));
      vAt.assign(positionGeometry.xy);
      vFlake.assign(select(isFlake, 1.0, 0.0));
      vLook.assign(vec4(skyToneMap(around.sky.mul(BRIGHTER)), alpha));
      //Those not falling are all in one point
      return cameraProjectionMatrix.mul(cameraViewMatrix.mul(vec4(corner.add(cameraPosition), 1.0)));
    })();
    material.fragmentNode = Fn(function(){
      const across = smoothstep(0.0, 0.8, vAt.x.abs().oneMinus()).mul(smoothstep(0.0, 0.5, vAt.y.abs().oneMinus()));
      const round = smoothstep(0.2, 1.0, vAt.length()).oneMinus();
      const alpha = mix(across, round, vFlake).mul(vLook.a).toVar();
      return vec4(vLook.rgb.mul(alpha), alpha);
    })();
    const mesh = this.mesh = new THREE.Mesh(geometry, material);
    mesh.frustumCulled = false;
    mesh.renderOrder = 3;

    const wind = new THREE.Vector3(), velocity = new THREE.Vector3();
    const wrap = (v, size) => v - Math.floor(v / size) * size;
    const move = function(travel, seconds){
      travel.addScaledVector(velocity, seconds);
      travel.set(wrap(travel.x, BOX), wrap(travel.y, HIGH * WRAP), wrap(travel.z, BOX));
    };
    let inScene = false, last = 0.0;
    this.tick = function(t){
      const seconds = Math.min(Math.max(t - last, 0.0) * 0.001, 0.1);
      last = t;
      mesh.visible = around.falling;
      if(!around.falling) return;
      if(!inScene){
        inScene = true;
        skyDirector.scene.add(mesh);
      }
      //Sky frame x north, y west, to the world's
      wind.set(-settings.wind.y, 0.0, -settings.wind.x).multiplyScalar(NEAR_GROUND);
      const speed = fallSpeed(medianDrop(Math.max(settings.rain, 0.3)));
      velocity.copy(wind).setY(-speed);
      U.rainWay.value.copy(velocity).normalize();
      U.streak.value = 0.5 * STREAK_SECONDS * velocity.length();
      move(U.rain.value, seconds);
      velocity.copy(wind).setY(-SNOW_SPEED);
      move(U.snow.value, seconds);
      U.seconds.value = (U.seconds.value + seconds) % 100.0;
    };
  }
}
