//The weather that falls or blows, as numbers anyone can set: data.skyWeather. All dry to begin with,
//and read every frame, so weather can turn into other weather. There are no tags for it.
//
//  skyWeather(data)      data.skyWeather, made on first use
//  createWeather(data)   {W, update()}: the uniforms made from it, and from the clouds
import * as THREE from 'three/webgpu';
import {If, mix, smoothstep, texture, uniform, uniformArray, vec2} from 'three/tsl';
import {AHEAD_PLACES, AHEAD_STRIDE, SPECIES_BASE_FRACTIONS, aheadAt, speciesValue} from './nodes/cloud-density.js';
import {SHARE_STEPS, SNOW_SPEED, fallSpeed, humidity, medianDrop, sharesLeft} from './rain-physics.js';

export const skyWeather = data => data.skyWeather = data.skyWeather || {
  //mm/h of water that reaches the ground, the mean over some tens of km. The thick clouds share it out.
  rain: 0.0,
  //0 steady rain from the whole sheet .. 1 showers from a few cores
  convective: 0.0,
  //C at the ground. Under about 2 it snows; the gap between the two dries rain out on its way down.
  temperature: 15.0,
  dewPoint: 10.0,
  //0 .. 1, how much of the rain is to be seen from outside, as shafts under distant clouds. Off, rain only
  //comes and goes with the cloud overhead (David, 2026-12-25: you should not see it coming at you)
  shafts: 0.0,
  //0 .. 1, how readily tall heaps over dry air trail rain that never lands
  virga: 0.0,
  //0 .. 1, how much of a thunderstorm this is
  storm: 0.0,
  //0 .. 1, a storm on its way: lightning from cloud to cloud, far off, on the side skyCloud.ahead comes from
  brewing: 0.0,
  //mm across, 0 for none
  hail: 0.0,
  //m/s near the ground, sky frame: x north, y west
  wind: new THREE.Vector2(),
  gust: 0.0,
  //0 .. 1 each
  fog: 0.0,
  dust: 0.0,
  //0 .. 1, how much of the lightning keeps inside the clouds: bare bolts .. nothing but clouds that light up
  sheet: 0.3,
  //How bright lightning may be: 0 none .. 1
  flashes: 0.5
};

//Rates in the table of what is left, evenly spaced in log
const RATES = 16, LEAST = 0.05, MOST = 200.0;
const SPAN = Math.log(MOST / LEAST);
const MOST_ALOFT = 6.0;       //times the rain at the ground, however dry the air
//mm/h from heaps the record says are dry, and the share of 1 mm/h that would land when the air is dry
//enough for all of that and when it is too damp for any. More than nature's, or it could not be seen.
const VIRGA_MOST = 4.0, VIRGA_LANDS = [0.15, 0.5];
const MOST_LEAN = 1.2;

export function createWeather(data){
  const settings = skyWeather(data), clouds = data.skyCloud;
  //Two tables in one, side by side in y: under the low deck and under the middle one.
  const shares = new Float32Array(RATES * SHARE_STEPS * 2), half = new Uint16Array(shares.length);
  const table = new THREE.DataTexture(half, RATES, SHARE_STEPS * 2, THREE.RedFormat, THREE.HalfFloatType);
  table.minFilter = table.magFilter = THREE.LinearFilter;
  table.colorSpace = THREE.NoColorSpace;
  const W = {
    //By row of data.skyCloud.ahead, or all the same without it. mm/h as it leaves the cloud
    aloft: uniformArray(new Array(AHEAD_PLACES).fill(0.0), 'float'),
    convective: uniform(0.0),
    //mm/h that the cores of heaps let go and that hardly lands. Not from the middle deck: under a sheet
    //it has no edges, and looked like dirt on the sky (David, 2026-12-25)
    virga: uniform(0.0),
    temperature: uniform(15.0),
    //Meters it is carried sideways for each meter it falls, sky frame x and z
    lean: uniform(new THREE.Vector2()),
    lowBase: uniform(1000.0), midBase: uniform(4000.0),
    wet: uniform(0.0),
    table: texture(table)
  };
  const at = {shares, column: new Float32Array(SHARE_STEPS)};
  let known = '';
  const landing = function(rate, deck){
    const x = Math.min(Math.max(Math.log(Math.max(rate, LEAST) / LEAST) / SPAN, 0.0), 1.0) * (RATES - 1), i = Math.min(Math.floor(x), RATES - 2);
    const row = (deck * SHARE_STEPS + SHARE_STEPS - 1) * RATES;
    return shares[row + i] + (x - i) * (shares[row + i + 1] - shares[row + i]);
  };
  //The rain that has to leave the cloud for this much to land
  const aloftFor = function(rain){
    if(!(rain > 0.0)) return 0.0;
    let rate = rain;
    for(let i = 0; i < 6; ++i) rate = rain / Math.max(landing(rate, 0), 1.0 / MOST_ALOFT);
    return Math.min(rate, MOST);
  };
  const mostVirga = function(){
    if(!(clouds.coverage > 0.0 && settings.virga > 0.0 && settings.shafts > 0.0)) return 0.0;
    const damp = THREE.MathUtils.smoothstep(landing(1.0, 0), ...VIRGA_LANDS);
    return VIRGA_MOST * settings.virga * (1.0 - damp);
  };

  const update = function(){
    const base = clouds.startHeight * speciesValue(SPECIES_BASE_FRACTIONS, clouds.type), midBase = clouds.midHeight;
    const T = settings.temperature, dry = 1.0 - humidity(T, settings.dewPoint);
    //Only when something moved enough to see: the table is a few thousand small sums
    const now = [Math.round(base / 50.0), Math.round(midBase / 100.0), Math.round(dry * 100.0)].join();
    if(now !== known){
      known = now;
      for(let r = 0; r < RATES; ++r) for(let deck = 0; deck < 2; ++deck){
        //Air is all but full of water at the base of the cloud it made; under the middle deck
        //it is only damp, for that cloud came from somewhere else.
        sharesLeft(LEAST * Math.exp(SPAN * r / (RATES - 1)), deck ? midBase : base, deck ? 0.5 * dry : 0.0, dry, at.column);
        for(let k = 0; k < SHARE_STEPS; ++k){
          const i = (deck * SHARE_STEPS + k) * RATES + r;
          shares[i] = at.column[k];
          half[i] = THREE.DataUtils.toHalfFloat(at.column[k]);
        }
      }
      table.needsUpdate = true;
    }
    const ahead = clouds.ahead;
    let most = 0.0;
    for(let i = 0; i < AHEAD_PLACES; ++i){
      const rain = aloftFor(ahead ? ahead.places[i * AHEAD_STRIDE + 7] : settings.rain);
      W.aloft.array[i] = rain;
      most = Math.max(most, rain);
    }
    W.convective.value = settings.convective;
    W.virga.value = mostVirga();
    W.temperature.value = T;
    W.lowBase.value = base;
    W.midBase.value = midBase;
    //Wind blows harder up where the rain comes from
    const snowy = Math.min(Math.max((1.8 - T) / 1.8, 0.0), 1.0);
    const speed = fallSpeed(medianDrop(Math.max(most, 1.0))) * (1.0 - snowy) + 3.0 * SNOW_SPEED * snowy;
    W.lean.value.copy(settings.wind).multiplyScalar(1.3 / speed);
    if(W.lean.value.length() > MOST_LEAN) W.lean.value.setLength(MOST_LEAN);
    W.wet.value = Math.max(most, W.virga.value) > 0.0 ? 1.0 : 0.0;
  };

  //The share of a rate left at a height: below is 0 at the cloud's base and 1 at the ground.
  const shareLeft = function(rate, below, midDeck){
    const x = rate.max(LEAST).div(LEAST).log().div(SPAN).clamp(0.0, 1.0).mul(RATES - 1).add(0.5).div(RATES);
    const y = below.clamp(0.0, 1.0).mul(SHARE_STEPS - 1).add(0.5).add(midDeck.mul(SHARE_STEPS)).div(2 * SHARE_STEPS);
    return W.table.sample(vec2(x, y)).level(0).r;
  };
  //mm/h leaving the clouds over a place on average, given C.ahead, and how far the record calls it dry
  const wantedAt = function(ahead, xz){
    const wanted = W.aloft.element(0).toVar();
    If(ahead.on.greaterThan(0.5), function(){
      const {row, next, between} = aheadAt(ahead, xz);
      wanted.assign(mix(W.aloft.element(row), W.aloft.element(next), between));
    });
    return wanted;
  };
  const dryness = wanted => smoothstep(0.02, 0.2, wanted).oneMinus();
  return {W, settings, update, shareLeft, landing, aloftFor, wantedAt, dryness};
}
