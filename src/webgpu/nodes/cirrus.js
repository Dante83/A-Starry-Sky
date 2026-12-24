//The high clouds: ice on a thin shell some 9km up, drawn once for every pixel of the dome. They
//are far thinner than they are distant, so there is no march: one hit, a few reads of the map
//that src/python/cirrus-baker makes, and light scattered once.
//
//  const cirrus = createCirrus(clouds);   null without high cloud in the tags
//  cirrus.update(clouds, camera, t);      each frame: takes up changes to data.skyCloud
//  cirrus.at(A, U, T, direction)          vec4: light through the air below it, and how much of
//                                         what is behind it hides. Uses derivatives, so call it
//                                         outside of branches.
import * as THREE from 'three/webgpu';
import {Fn, If, float, vec2, vec3, vec4, mix, smoothstep, texture, uniform} from 'three/tsl';
import {createAheadUniforms, updateAheadUniforms, aheadAt} from './cloud-density.js';
import {METERS_TO_KM} from './atmosphere-functions.js';

//Meters to a tile, and degrees off the wind: tufts, more tufts, and where they gather.
const LAYERS = [[50000.0, 0.0], [81000.0, 11.0], [170000.0, -20.0]];
const TUFT_DEPTH = 2.6, VEIL_DEPTH = 1.5;
//Ice throws most light forward; the broad rest is what makes it white away from the sun.
const SUN_FORWARD_G = 0.93, MOON_FORWARD_G = 0.8, BROAD_G = 0.05, FORWARD_SHARE = 0.3, LIGHT_SCALE = 1.6;
//What the glow round the sun levels off towards. Without it a veil fills the whole range of the
//screen, and the colours of the halos in it have nowhere to go. Streaks stay whiter, and so does
//everything well away from the sun.
const MOST_LIGHT = 0.8, STREAKS_HELD = 0.35;
//Scattered forward, light is hardly lost: how much of the depth hides what is behind.
const HIDING = 0.6;
const MAX_SLANT = 12.0;
//Seconds for the streaks to come round to a new wind.
const TURN_SECONDS = 40.0;
const HISTORY_MAX_GAP_MS = 1000.0;

export function createCirrus(clouds){
  if(!(clouds.highCoverage > 0.0)) return null;
  const placeholder = new THREE.DataTexture(new Uint8Array(4), 1, 1);
  placeholder.needsUpdate = true;
  const map = texture(placeholder);
  new THREE.TextureLoader().load(StarrySky.assetPaths.cirrusMap, function(image){
    image.colorSpace = THREE.NoColorSpace;
    image.wrapS = image.wrapT = THREE.RepeatWrapping;
    image.minFilter = THREE.LinearMipmapLinearFilter;
    image.anisotropy = 8;
    map.value = image;
  }, undefined, function(){
    console.error(`Could not load the high clouds from ${StarrySky.assetPaths.cirrusMap}. Point <sky-cirrus-map> somewhere that has them.`);
  });

  const ahead = createAheadUniforms();
  const cover = uniform(0.0), type = uniform(0.0), shellHeight = uniform(9000.0);
  //xy the wind's direction over the size of the tile, zw where the observer stands in it
  const layers = LAYERS.map(() => uniform(new THREE.Vector4()));
  const places = LAYERS.map(() => new THREE.Vector2(0.37, 0.61));
  const previousCamera = new THREE.Vector2();
  let angle = null, previous = 0.0;
  const update = function(settings, camera, t){
    cover.value = settings.highCoverage;
    type.value = settings.highType;
    updateAheadUniforms(ahead, settings.ahead);
    shellHeight.value = settings.highHeight;
    const wind = settings.highVelocity, x = -camera.z, z = -camera.x;
    const step = angle !== null && t > previous && t - previous < HISTORY_MAX_GAP_MS ? t - previous : 0.0;
    const towards = wind.lengthSq() > 0.0 ? Math.atan2(wind.y, wind.x) : angle || 0.0;
    if(angle === null){
      angle = towards;
      previousCamera.set(x, z);
      places.forEach((p, i) => p.set((clouds.startSeed * 0.00137 * (i + 1)) % 1.0, (clouds.startSeed * 0.00091 * (i + 2)) % 1.0));
    }
    const turn = Math.atan2(Math.sin(towards - angle), Math.cos(towards - angle));
    angle += turn * (1.0 - Math.exp(-step * 0.001 / TURN_SECONDS));
    const dx = x - previousCamera.x - wind.x * step / 500.0, dz = z - previousCamera.y - wind.y * step / 500.0;
    previousCamera.set(x, z);
    previous = t;
    LAYERS.forEach(function([tile, degrees], i){
      const a = angle + degrees * Math.PI / 180.0, c = Math.cos(a) / tile, s = Math.sin(a) / tile, p = places[i];
      p.set((p.x + dx * c + dz * s) % 1.0, (p.y - dx * s + dz * c) % 1.0);
      layers[i].value.set(c, s, p.x, p.y);
    });
  };

  const at = (A, U, T, direction) => Fn(function(){
    const R = A.C.radiusOfEarth * 1000.0;
    const mu = direction.y.max(0.0).toVar();
    const b = mu.mul(R).toVar(), c = shellHeight.mul(shellHeight.add(2.0 * R)).toVar();
    const point = direction.mul(c.div(b.add(b.mul(b).add(c).sqrt()))).toVar();
    const read = function(layer){
      return map.sample(vec2(point.x.mul(layer.x).add(point.z.mul(layer.y)), point.z.mul(layer.x).sub(point.x.mul(layer.y))).add(layer.zw));
    };
    const first = read(layers[0]).toVar(), second = read(layers[1]).toVar(), gather = read(layers[2]).b.toVar();
    const result = vec4(0.0).toVar();
    const local = vec2(cover, type).toVar();
    If(ahead.on.greaterThan(0.5), function(){
      const {row, next, between} = aheadAt(ahead, point.xz);
      local.assign(mix(ahead.high.element(row).yz, ahead.high.element(next).yz, between));
    });
    const edge = local.x.mul(-1.2).add(1.0).toVar();
    const patches = smoothstep(edge, edge.add(0.4), gather).toVar();
    If(patches.greaterThan(0.0).and(direction.y.greaterThan(0.0)), function(){
      const up = vec3(point.x, point.y.add(R), point.z).normalize().toVar();
      const slant = float(1.0).div(up.dot(direction).max(1.0 / MAX_SLANT));
      const tufts = first.r.mul(first.r).add(second.r.mul(second.r).mul(local.x)).mul(TUFT_DEPTH);
      const veil = first.g.mul(first.g).add(second.g.mul(second.g)).mul(0.5 * VEIL_DEPTH);
      //The heads of the tufts show as dots in a veil, so they go before it is whole
      const depth = tufts.mul(smoothstep(0.0, 0.8, local.y).oneMinus()).add(veil.mul(local.y)).mul(patches).mul(slant).toVar();

      const kilometers = shellHeight.mul(METERS_TO_KM).toVar();
      const y = A.radiusToY(kilometers.add(A.C.radiusOfEarth)).toVar();
      const through = (cosine, height) => texture(T.transmittance, vec2(A.viewZenithToX(cosine), height)).level(0).rgb;
      //Up there the sun sets late, and its last light has come the long way: down to where it
      //grazes the Earth, and up again. That is what turns cirrus red.
      const arriving = Fn(function([cosine]){
        const above = through(cosine.abs(), y).toVar();
        const graze = kilometers.add(A.C.radiusOfEarth).mul(cosine.mul(cosine).oneMinus().sqrt()).sub(A.C.radiusOfEarth).toVar();
        If(cosine.lessThan(0.0), function(){
          const half = through(float(0.0), A.radiusToY(graze.max(0.0).add(A.C.radiusOfEarth))).toVar();
          above.assign(half.mul(half).div(above.max(1e-4)).min(1.0).mul(smoothstep(0.0, 1.0, graze)));
        });
        return above;
      });
      const lobe = (g, x) => float((1.0 - g * g) * 0.25 / Math.PI).div(x.mul(-2.0 * g).add(1.0 + g * g).pow(1.5));
      const scattered = depth.negate().exp().oneMinus().toVar();
      const light = vec3(0.0).toVar();
      [[U.sunPosition, vec3(U.sunIntensity), SUN_FORWARD_G], [U.moonPosition, U.moonLightColor.mul(U.moonIntensity), MOON_FORWARD_G]].forEach(function([position, color, forward]){
        const cosine = up.dot(position).toVar();
        If(cosine.greaterThan(-0.08), function(){
          const x = direction.dot(position).toVar();
          light.addAssign(color.mul(arriving(cosine)).mul(mix(lobe(BROAD_G, x), lobe(forward, x), FORWARD_SHARE)));
        });
      });
      const here = A.radiusToY(U.cameraHeight.add(A.C.radiusOfEarth));
      const below = through(mu, here).div(through(up.dot(direction).max(0.0), y).max(1e-3)).min(1.0);
      const shine = light.mul(scattered).mul(below).mul(LIGHT_SCALE).toVar();
      const held = smoothstep(0.5, 0.85, direction.dot(U.sunPosition)).mul(mix(float(STREAKS_HELD), float(1.0), local.y));
      shine.divAssign(shine.dot(vec3(0.2126, 0.7152, 0.0722)).div(MOST_LIGHT).mul(held).add(1.0));
      result.assign(vec4(shine, depth.mul(-HIDING).exp().oneMinus()));
    });
    return result;
  })();
  return {update, at};
}
