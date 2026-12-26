//The square of sky the sun or moon is drawn into: 5000 m out, facing the camera, four discs
//wide. The WebGL2 build blends it over the finished, sRGB encoded sky as a mesh. WebGPU
//blends before encoding, so here the dome looks the square up itself and blends it in
//encoded values. Whatever hides the dome hides the body too.
import * as THREE from 'three/webgpu';
import {Fn, If, vec2, vec3, float, mix, smoothstep, texture, uniform, dFdx, dFdy} from 'three/tsl';
import {linearTosRGB} from './atmosphere-functions.js';
import {skyToneMap} from './tonemap.js';

//three's world frame to the sky's and back: x and z swapped and negated
const swap = v => vec3(v.z.negate(), v.y, v.x.negate());

export function createBodyQuad(angularDiameter, black){
  const side = 8.0 * 5000.0 * Math.sin(angularDiameter * Math.PI / 360.0);
  const quad = {
    side,
    image: texture(black),
    shown: uniform(0.0),
    center: uniform(new THREE.Vector3(0, 5000, 0)),
    toLocal: uniform(new THREE.Matrix3()),
    toWorld: uniform(new THREE.Matrix3()),
    cameraPosition: uniform(new THREE.Vector3())
  };

  const holder = new THREE.Object3D(), axis = new THREE.Vector3();
  quad.place = function(offset, cameraPosition, roll){
    holder.position.copy(offset);
    holder.lookAt(0.0, 0.0, 0.0);
    holder.rotateOnWorldAxis(axis.copy(offset).normalize(), roll);
    holder.updateMatrix();
    quad.center.value.copy(offset);
    quad.cameraPosition.value.copy(cameraPosition);
    quad.toWorld.value.setFromMatrix4(holder.matrix);
    quad.toLocal.value.copy(quad.toWorld.value).transpose();
  };

  //From the camera to a point of the square, in the sky frame. uv from the bottom left.
  quad.pointAt = at => swap(quad.center.add(quad.toWorld.mul(vec3(at.sub(0.5).mul(side), 0.0))));
  //Towards the camera in the square's own axes. The GLSL turns the SKY frame direction with
  //the WORLD frame matrix, and does not normalize what it interpolates; both kept, since
  //only the moon's roughness term reads it.
  quad.viewAt = at => quad.toLocal.mul(quad.pointAt(at).negate())
    .div(quad.center.dot(quad.center).add(side * side * 0.5).sqrt());

  //Where a direction in the sky frame meets the square
  const locate = Fn(function([direction]){
    const world = swap(direction).toVar();
    const along = world.dot(quad.center).toVar();
    const hit = world.mul(quad.center.dot(quad.center).div(along.max(1.0))).sub(quad.center);
    //z is negative behind us
    return vec3(quad.toLocal.mul(hit).xy.div(side).add(0.5), along);
  });

  //over(sky, body, falloff) blends in encoded values. Call it outside any branch. weather, if any, does to
  //the picture what was done to the sky round it, or the square shows as a circle in rain and lightning.
  quad.composite = function(encoded, direction, corona, over, weather = light => light){
    const at = locate(direction).toVar();
    const flipped = vec2(at.x, at.y.oneMinus()).toVar();
    const dx = dFdx(flipped).toVar(), dy = dFdy(flipped).toVar();
    const inside = at.x.min(at.y).greaterThanEqual(0.0).and(at.x.max(at.y).lessThanEqual(1.0)).and(at.z.greaterThan(1.0));
    If(quad.shown.greaterThan(0.5).and(inside), function(){
      const texel = quad.image.sample(flipped).grad(dx, dy).toVar();
      const light = weather(corona ? texel.rgb.add(texel.a) : texel.rgb);
      const falloff = smoothstep(0.0, 1.0, float(Math.SQRT1_2).sub(at.xy.distance(vec2(0.5)).mul(2.7).sub(0.8).min(1.0)));
      encoded.assign(over(encoded, linearTosRGB(skyToneMap(light)), falloff));
    });
  };
  return quad;
}
export const added = (sky, body, falloff) => sky.add(body.mul(falloff)).min(1.0);
export const faded = (sky, body, falloff) => mix(sky, body, falloff);
