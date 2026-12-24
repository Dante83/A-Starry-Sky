//What the passes of one sky share: the atmosphere functions, the uniform block and the
//texture nodes. Built on first use, once the tables exist.
import * as THREE from 'three/webgpu';
import {texture, texture3D, cubeTexture, uniform} from 'three/tsl';
import {createSkyUniforms} from './uniforms.js';
import {createCirrus} from './nodes/cirrus.js';
import {createBodyQuad} from './nodes/body-quad.js';

const contexts = new WeakMap();

//Placeholders. Never share one: three tells texture nodes apart by the texture they hold
//when a shader is built, and two that hold the same one stay joined for good.
const empty = function(value){
  const t = new THREE.DataTexture(new Uint8Array(value), 1, 1);
  t.colorSpace = THREE.NoColorSpace;
  t.minFilter = t.magFilter = THREE.LinearFilter;
  t.needsUpdate = true;
  return t;
};
const emptyArray = function(){
  const t = new THREE.DataArrayTexture(new Uint8Array(8), 1, 1, 2);
  t.needsUpdate = true;
  return t;
};
const emptyCube = function(){
  const t = new THREE.CubeTexture([0, 1, 2, 3, 4, 5].map(() => empty([0, 0, 0, 0])));
  t.needsUpdate = true;
  return t;
};

export function skyContext(skyDirector){
  if(contexts.has(skyDirector)) return contexts.get(skyDirector);
  const assets = skyDirector.assetManager, data = assets.data;
  const tables = skyDirector.atmosphereLUTLibrary;
  const images = assets.images;
  const black = () => empty([0, 0, 0, 0]);

  const T = {
    transmittance: tables.transmittance,
    mie: tables.mieScatteringSum,
    rayleigh: tables.rayleighScatteringSum,
    blueNoise: texture(images.blueNoiseImages[0] || black()),
    starHashCubemap: cubeTexture(emptyCube()),
    starData: texture(emptyArray()),
    starColorMap: texture(black()),
    moonMaps: texture(emptyArray()),
    eclipseShadowLUT: texture(black()),
    solarEclipseMap: texture(black())
  };
  if(data.skyMilkyWay.milkyWayEnabled){
    T.milkyWayEmissionMap = texture(black());
    T.milkyWayAbsorptionMap = texture(black());
    T.milkyWayIntensity = uniform(data.skyMilkyWay.milkyWayIntensity);
  }
  if(data.skyHalos.halosEnabled){
    T.haloMaps = texture(emptyArray());
    const atlas = data.skyHalos.atlas;
    T.haloLayout = {
      thetaMax: atlas.thetaMaxDegrees * Math.PI / 180.0,
      elevationStep: atlas.elevationStepDegrees * Math.PI / 180.0,
      elevationLayers: atlas.elevationLayers
    };
    T.sunHaloGains = uniform(new THREE.Vector3());
    T.moonHaloGains = uniform(new THREE.Vector3());
  }
  if(data.skyCloud.cloudsEnabled){
    T.cloudMap = texture(black());
    T.cirrus = createCirrus(data.skyCloud);
  }
  if(data.skyAurora.auroraEnabled) T.auroraMap = texture(black());

  //The textures AssetManager hands over as they load, under the names it knows them by.
  const assetUniforms = {};
  ['starHashCubemap', 'starData', 'starColorMap', 'milkyWayEmissionMap', 'milkyWayAbsorptionMap', 'haloMaps',
    'moonMaps', 'eclipseShadowLUT', 'solarEclipseMap'].forEach(function(name){
    if(T[name]) assetUniforms[name] = T[name];
  });
  //For those that loaded before there was anything to hand them to.
  const adoptImages = function(){
    const adopt = (name, value) => { if(T[name] && value) T[name].value = value; };
    adopt('starHashCubemap', images.starImages.starHashCubemap);
    adopt('starColorMap', images.starImages.starColorMap);
    adopt('starData', skyDirector.stellarLUTLibrary && skyDirector.stellarLUTLibrary.starDataArray);
    adopt('milkyWayEmissionMap', images.milkyWayImages && images.milkyWayImages.milkyWayEmissionMap);
    adopt('milkyWayAbsorptionMap', images.milkyWayImages && images.milkyWayImages.milkyWayAbsorptionMap);
    adopt('moonMaps', images.moonImages && images.moonImages.moonMaps);
    adopt('eclipseShadowLUT', images.eclipseShadowLUTImage);
    adopt('solarEclipseMap', images.solarEclipseImage);
    adopt('haloMaps', images.haloImages && images.haloImages.haloMaps);
  };

  const context = {assetUniforms, adoptImages, skyDirector, data, images, A: tables.functions, U: createSkyUniforms(skyDirector), T,
    sunQuad: createBodyQuad(data.skyAtmosphericParameters.sunAngularDiameter, black()),
    moonQuad: createBodyQuad(data.skyAtmosphericParameters.moonAngularDiameter, black())};
  contexts.set(skyDirector, context);
  return context;
}
