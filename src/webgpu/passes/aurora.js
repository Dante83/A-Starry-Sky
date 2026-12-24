//Marches the aurora once per frame into a map of the upper hemisphere, indexed by
//direction, and publishes it as this.auroraMap. Ported from AuroraRenderer.js,
//aurora-curtain.glsl, aurora-patch.glsl and aurora-march.glsl, which hold the long
//explanations of every constant below. The passes are compute here:
//  curtain -- the shape of every arc along its length, into three 4096 x 1 strips.
//  patch   -- the pulsating patches around the observer, when there are any.
//  march   -- each map texel marched through the shell the curtains hang in, and
//             blended into the last frame's map.
import * as THREE from 'three/webgpu';
import {Fn, uniform, texture, textureStore, instanceIndex, uvec2, vec2, vec4, float} from 'three/tsl';
import {CURTAIN_TEXELS, PATCH_TEXELS, MAP_K, curtainAt, patchAt, marchAt} from '../nodes/aurora.js';
import {skyContext} from '../context.js';

const createMap = function(width, height, mipmaps){
  const t = new THREE.StorageTexture(width, height);
  t.type = THREE.HalfFloatType;
  t.format = THREE.RGBAFormat;
  t.colorSpace = THREE.NoColorSpace;
  t.minFilter = mipmaps ? THREE.LinearMipmapLinearFilter : THREE.LinearFilter;
  t.magFilter = THREE.LinearFilter;
  t.wrapS = t.wrapT = THREE.ClampToEdgeWrapping;
  t.generateMipmaps = mipmaps;
  return t;
};

export class AuroraRenderer {
  constructor(skyDirector){
    const self = this;
    const renderer = skyDirector.renderer;
    const assetManager = skyDirector.assetManager;
    const {A, data} = skyContext(skyDirector);
    const auroraParameters = data.skyAurora;
    const locationData = data.skyLocationData;

    //Weight of the new frame in the history, a window of about 7 frames.
    const AURORA_HISTORY_BLEND = 0.15;
    //A gap longer than this between frames throws the history away.
    const AURORA_HISTORY_MAX_GAP_MS = 1000.0;
    const AURORA_MAP_K = MAP_K;

    const U = {
      time: uniform(0.0), foldScale: uniform(1.0), patchTime: uniform(0.0),
      steps: uniform(auroraParameters.raymarchSteps),
      promptEmission: uniform(new THREE.Vector3()), greenEmission: uniform(new THREE.Vector3()), redEmission: uniform(new THREE.Vector3()),
      energy: uniform(0.4),
      poleward: uniform(new THREE.Vector2(1.0, 0.0)), cotDip: uniform(0.23),
      ovalOffset: uniform(0.0), ovalRadius: uniform(2500.0), ovalWidth: uniform(800.0),
      columnScale: uniform(1.0), redScale: uniform(1.0), patchScale: uniform(0.0),
      //A live reference into the sky state, for the sunlit tops.
      sunDirection: uniform(skyDirector.skyState.sun.position),
      historyBlend: uniform(1.0), jitter: uniform(new THREE.Vector2()), frame: uniform(0.0)
    };

    //The aurora's clock is in seconds, wrapped every ~28 hours so the noise inputs
    //stay small.
    const AURORA_TIME_WRAP_SECONDS = 100000.0;

    //Sub texel jitter sequence, Halton bases 2 and 3, centred on zero.
    const HALTON_LENGTH = 16;
    const halton = function(index, base){
      let result = 0.0;
      let fraction = 1.0 / base;
      let i = index;
      while(i > 0){
        result += (i % base) * fraction;
        i = Math.floor(i / base);
        fraction /= base;
      }
      return result;
    };
    const jitterSequence = [];
    for(let i = 1; i <= HALTON_LENGTH; ++i){
      jitterSequence.push(new THREE.Vector2(halton(i, 2) - 0.5, halton(i, 3) - 0.5));
    }

    //The map is stereographic from the nadir, so N / (2 K) texels per radian on the
    //horizon and half that at the zenith. The curtains are sheets a few km thick
    //with crisp folds, so a texel per screen pixel at the horizon.
    const AURORA_MAP_TEXELS_PER_PIXEL = 1.0;
    const AURORA_MAP_MIN_SIZE = 512;
    const AURORA_MAP_MAX_SIZE = 1024;
    const auroraMapTexels = 2.0 * AURORA_MAP_K * skyDirector.pixelsPerRadian * AURORA_MAP_TEXELS_PER_PIXEL;
    const MAP_SIZE = Math.min(Math.max(Math.ceil(auroraMapTexels / 64.0) * 64, AURORA_MAP_MIN_SIZE), AURORA_MAP_MAX_SIZE);

    //What each emitter looks like: linear sRGB per kilorayleigh, in units of the
    //luminance of a real moonless sky (22 mag per square arcsecond, 1.712e-4 cd/m2).
    //From the CIE 1931 2 degree observer (colord's CIE1931-2deg-XYZ table) at
    //683 lm/W, with 1 R = 1e10 / (4 pi) photons per m2 per s per sr, taken to
    //linear sRGB and brought into gamut by clipping the negative channels and
    //rescaling to the true luminance, which keeps the lines saturated. One kR of
    //557.7nm comes to 1.93e-4 cd/m2.
    //  prompt -- N2+ 427.8nm, with 3 kR of the N2 first positive bands (654 to
    //            680nm) for each kR of it: the magenta of the lower fringe
    //  green  -- O(1S) 557.7nm
    //  red    -- O(1D) 630.0nm and 636.4nm, 3 to 1
    const PROMPT_EMISSION = new THREE.Vector3(0.46516, 0.0, 0.71160);
    const GREEN_EMISSION = new THREE.Vector3(0.29969, 1.48808, 0.0);
    const RED_EMISSION = new THREE.Vector3(1.17461, 0.0, 0.0);

    //The old per species tags still work, on top of the physics. A colour tag swaps
    //the line's colour for its own at the line's luminance; an intensity tag scales
    //the line by its ratio to the default below. These defaults must match
    //StarrySky.DefaultData.skyAurora in SkyAurora.js. The cutoff tags thresholded
    //the retired caustic texture and do nothing now.
    const DEFAULT_NITROGEN_INTENSITY = 4.0;
    const DEFAULT_MOLECULAR_OXYGEN_INTENSITY = 2.0;
    const DEFAULT_ATOMIC_OXYGEN_INTENSITY = 0.3;
    const BT709 = new THREE.Vector3(0.2126, 0.7152, 0.0722);
    const sRGBToLinear = function(c){
      return c <= 0.04045 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4);
    };
    const emission = function(physical, colorSet, color, intensity, defaultIntensity){
      const result = physical.clone();
      if(colorSet){
        const custom = new THREE.Vector3(sRGBToLinear(color.red / 255.0), sRGBToLinear(color.green / 255.0), sRGBToLinear(color.blue / 255.0));
        const customLuminance = custom.dot(BT709);
        result.copy(customLuminance > 0.0 ? custom.multiplyScalar(physical.dot(BT709) / customLuminance) : custom);
      }
      return result.multiplyScalar(intensity / defaultIntensity);
    };
    //The tags were named for the species as v1 understood them: nitrogen for the
    //pink fringe, molecular oxygen for the green (really atomic, O(1S)), and atomic
    //oxygen for the red.
    U.promptEmission.value.copy(emission(PROMPT_EMISSION, auroraParameters.nitrogenColorSet, auroraParameters.nitrogenColor, auroraParameters.nitrogenIntensity, DEFAULT_NITROGEN_INTENSITY));
    U.greenEmission.value.copy(emission(GREEN_EMISSION, auroraParameters.molecularOxygenColorSet, auroraParameters.molecularOxygenColor, auroraParameters.molecularOxygenIntensity, DEFAULT_MOLECULAR_OXYGEN_INTENSITY));
    U.redEmission.value.copy(emission(RED_EMISSION, auroraParameters.atomicOxygenColorSet, auroraParameters.atomicOxygenColor, auroraParameters.atomicOxygenIntensity, DEFAULT_ATOMIC_OXYGEN_INTENSITY));

    //Where the curtains hang. <sky-aurora> is a request for an aurora in THIS sky, so
    //the arcs are laid out overhead wherever the sky is, and the storm sets how
    //strong they are rather than where they are. Only their orientation comes from
    //the Earth: curtains run along magnetic east and west, so they are turned to the
    //observer's bearing to the geomagnetic pole of their hemisphere, taking the field
    //as a tilted dipole whose north pole (IGRF-13, 2025) sits here, geographic degrees.
    const GEOMAGNETIC_NORTH_POLE_LATITUDE = 80.7;
    const GEOMAGNETIC_NORTH_POLE_LONGITUDE = -72.7;
    const DEG_2_RAD = Math.PI / 180.0;

    //The arcs: spread across a band this many km wide, centred this far poleward of
    //the zenith, on an oval of this radius, hanging along a field that dips at the
    //angle typical of the auroral zone.
    const ARC_BAND_WIDTH = 600.0;
    const ARC_BAND_CENTRE = 100.0;
    const OVAL_RADIUS = 2500.0;
    const FIELD_DIP_DEGREES = 77.0;
    //Must match AURORA_ARC_FRACTION in aurora-march.glsl: the middle of the four arcs.
    const ARC_FRACTION_MIDDLE = 0.475;

    //What the storm does to the display, all smooth in Kp so that a weather system
    //can blend it. Brightness doubles every two Kp, from a faint quiet arc (a
    //curtain seen from below about 3kR of green at Kp 0) to an overhead display of
    //60kR and more at Kp 9, eleven times Kp 2; Kp 5 sits about where the curtains
    //were tuned before the storm existed. Harder electrons push the lower edge down
    //until the pink fringe shows; great storms add a high red; the arcs fold further,
    //spread wider and move faster.
    const stormBrightness = function(kp){return 0.2 * Math.pow(2.0, 0.5 * kp);};
    const stormEnergy = function(kp){return 0.2 + 0.7 * kp / 9.0;};
    const stormRed = function(kp){return 1.0 + kp * kp / 20.0;};
    const stormFolding = function(kp){return 0.6 + 0.8 * kp / 9.0;};
    const stormSpread = function(kp){return 0.8 + 0.6 * kp / 9.0;};
    const stormSpeed = function(kp){return 0.5 + kp / 6.0;};

    //Substorms. Every so often an arc brightens slowly (growth), then breaks up: in
    //half a minute it flares several times brighter, its rays race and its folds
    //deepen as it surges poleward (expansion), and over the next few minutes it fades
    //while pulsating patches come up across the sky (recovery). They come every 15
    //minutes on a quiet night down to every 6 in a great storm, each cycle a little
    //longer or shorter than the last, and not at all below Kp 1. The cycle runs on the
    //wall clock, capped per frame like the aurora's own clock. Set
    //skyAurora.substorms to false to hold the display steady, for a weather system
    //that would rather drive the storm itself.
    const SUBSTORM_PERIOD_QUIET = 900.0;
    const SUBSTORM_PERIOD_STORM = 360.0;
    const SUBSTORM_PERIOD_SPREAD = 0.5;       //Each cycle is 0.75 to 1.25 of the above
    const SUBSTORM_GROWTH_BRIGHTENING = 0.3;  //How far the arc brightens before it breaks
    const SUBSTORM_RISE = 15.0;               //Seconds from onset to peak
    const SUBSTORM_DECAY = 180.0;             //e-folding seconds of the fade
    const SUBSTORM_RECOVERY = [60.0, 240.0, 400.0]; //Patches start, peak, then e-fold
    //Peak brightening, on top of the storm's own. It has to be large: the tonemapper
    //squeezes a bright display, and at 3 (four times the light) a breakup read as a
    //mild swell.
    const SUBSTORM_BRIGHTENING = 6.0;
    const SUBSTORM_SPEEDUP = 3.0;
    const SUBSTORM_FOLDING = 1.0;
    const SUBSTORM_HARDENING = 0.25;          //Extra electron energy, for the pink fringe
    const SUBSTORM_SPREAD = 0.3;
    const SUBSTORM_POLEWARD_SURGE = 150.0;    //km the arcs surge poleward at the peak
    //Pulsating patch brightness against AURORA_COLUMN_KR: a faint background from
    //Kp 3 up, and most of it in recovery. A full patch is then a few kR of green.
    const PATCH_BACKGROUND = 0.025;
    const PATCH_RECOVERY = 0.15;
    const smoothstep = function(edge0, edge1, x){
      const t = Math.min(Math.max((x - edge0) / (edge1 - edge0), 0.0), 1.0);
      return t * t * (3.0 - 2.0 * t);
    };
    const cycleHash = function(n){
      const x = Math.sin(n * 12.9898 + 78.233) * 43758.5453;
      return x - Math.floor(x);
    };
    const substormPeriod = function(kp, index){
      const base = SUBSTORM_PERIOD_QUIET + (SUBSTORM_PERIOD_STORM - SUBSTORM_PERIOD_QUIET) * kp / 9.0;
      return base * (1.0 - 0.5 * SUBSTORM_PERIOD_SPREAD + SUBSTORM_PERIOD_SPREAD * cycleHash(index));
    };
    let substormIndex = 0;
    let substormCyclePeriod = substormPeriod(auroraParameters.activity, 0);
    //Start most of the way through the first cycle, so the first breakup comes within
    //a couple of minutes of the page opening rather than a quarter of an hour.
    let substormTime = 0.8 * substormCyclePeriod;
    //Where the last cycle left off when this one began. Each cycle fades these out as
    //its own phases rise, so the turn from one cycle to the next never jumps: not at
    //the natural end of a cycle, nor when triggerSubstorm cuts one short mid growth,
    //mid breakup or mid recovery.
    const substormCarry = {growth: 0.0, expansion: 0.0, recovery: 0.0};
    const substormPhases = function(c, P, carry, out){
      const rise = smoothstep(0.0, SUBSTORM_RISE, c);
      out.growth = SUBSTORM_GROWTH_BRIGHTENING * smoothstep(0.6 * P, P, c) + carry.growth * (1.0 - rise);
      out.expansion = Math.max(rise * Math.exp(-Math.max(c - SUBSTORM_RISE, 0.0) / SUBSTORM_DECAY), carry.expansion * Math.exp(-c / SUBSTORM_DECAY));
      out.recovery = smoothstep(SUBSTORM_RECOVERY[0], SUBSTORM_RECOVERY[1], c) * Math.exp(-Math.max(c - SUBSTORM_RECOVERY[1], 0.0) / SUBSTORM_RECOVERY[2]) + carry.recovery * (1.0 - smoothstep(0.0, SUBSTORM_RECOVERY[0], c));
      return out;
    };
    const substormEnd = {growth: 0.0, expansion: 0.0, recovery: 0.0};
    let substormEndsAt = null; //Set by triggerSubstorm to cut the cycle short
    const turnSubstormCycle = function(kp){
      substormPhases(substormEndsAt !== null ? substormEndsAt : substormCyclePeriod, substormCyclePeriod, substormCarry, substormEnd);
      //Leaving the first, unseen cycle hands over only its growth (see updateSubstorm).
      const seen = substormIndex > 0 ? 1.0 : 0.0;
      substormCarry.growth = substormEnd.growth;
      substormCarry.expansion = seen * substormEnd.expansion;
      substormCarry.recovery = seen * substormEnd.recovery;
      substormEndsAt = null;
      ++substormIndex;
      substormCyclePeriod = substormPeriod(kp, substormIndex);
    };
    const substormNow = {growth: 0.0, expansion: 0.0, recovery: 0.0};
    const substorm = {growth: 0.0, expansion: 0.0, recovery: 0.0};
    const updateSubstorm = function(kp, stepSeconds){
      substormTime += stepSeconds;
      if(substormEndsAt !== null){
        substormTime = 0.0;
        turnSubstormCycle(kp);
      }
      while(substormTime >= substormCyclePeriod){
        substormTime -= substormCyclePeriod;
        turnSubstormCycle(kp);
      }
      substormPhases(substormTime, substormCyclePeriod, substormCarry, substormNow);
      const strength = auroraParameters.substorms === false ? 0.0 : smoothstep(1.0, 4.0, kp);
      //The first cycle starts part way through, so its breakup and recovery would
      //belong to a substorm from before the page opened: only its growth counts, and
      //the first patches follow the first breakup anybody actually sees.
      const seen = substormIndex > 0 ? 1.0 : 0.0;
      substorm.growth = strength * substormNow.growth;
      substorm.expansion = strength * seen * substormNow.expansion;
      substorm.recovery = strength * seen * substormNow.recovery;
    };

    //Break up now: the current cycle ends on the next frame and the expansion begins,
    //rising from wherever the display was. For a weather system, or for impatience:
    //StarrySky.skyDirectorRef.renderers.auroraRenderer.triggerSubstorm().
    this.triggerSubstorm = function(){
      substormEndsAt = substormTime;
    };

    //How much the aurora lights the scene, for LightingManager: 1 is a steady Kp 5
    //display, and it follows the storm and the substorms.
    this.ambientStrength = 0.0;

    //The aurora's own clock runs faster in a stronger storm. It is integrated one
    //frame at a time, so a change of pace never jumps the curtains; a frame step is
    //capped so a paused tab does not lurch them either.
    const AURORA_MAX_CLOCK_STEP_SECONDS = 0.25;
    let auroraClock = 0.0;
    let wallClock = 0.0;

    U.ovalRadius.value = OVAL_RADIUS;
    U.cotDip.value = 1.0 / Math.tan(FIELD_DIP_DEGREES * DEG_2_RAD);

    //Everything here is read afresh every frame -- the observer's position and
    //skyAurora.activity both -- so either can be changed while the sky runs.
    const updateAuroraPlacement = function(){
      const kp = Math.min(Math.max(auroraParameters.activity, 0.0), 9.0);
      const latitude = locationData.latitude * DEG_2_RAD;
      const longitude = locationData.longitude * DEG_2_RAD;
      const poleLatitude = GEOMAGNETIC_NORTH_POLE_LATITUDE * DEG_2_RAD;
      const poleLongitude = GEOMAGNETIC_NORTH_POLE_LONGITUDE * DEG_2_RAD;

      //Which hemisphere's pole: the sign of the geomagnetic latitude.
      const southern = Math.sin(latitude) * Math.sin(poleLatitude) + Math.cos(latitude) * Math.cos(poleLatitude) * Math.cos(longitude - poleLongitude) < 0.0;

      //Poleward is the initial great circle bearing to that pole, clockwise from
      //north. The sky frame has x SOUTH, y up and z west: the frame
      //SkyInterpolator.cpp rotates the sun and moon into (the north celestial pole
      //lands at x = -cos(latitude)), so north is -x and east is -z.
      const targetLatitude = southern ? -poleLatitude : poleLatitude;
      const targetLongitude = southern ? poleLongitude + Math.PI : poleLongitude;
      const deltaLongitude = targetLongitude - longitude;
      const bearing = Math.atan2(
        Math.sin(deltaLongitude) * Math.cos(targetLatitude),
        Math.cos(latitude) * Math.sin(targetLatitude) - Math.sin(latitude) * Math.cos(targetLatitude) * Math.cos(deltaLongitude)
      );
      U.poleward.value.set(-Math.cos(bearing), -Math.sin(bearing));

      //The band of arcs overhead, widening with the storm about a fixed centre and
      //surging poleward in a substorm.
      const e = substorm.expansion;
      const bandWidth = ARC_BAND_WIDTH * stormSpread(kp) * (1.0 + SUBSTORM_SPREAD * e);
      U.ovalWidth.value = bandWidth;
      U.ovalOffset.value = ARC_BAND_CENTRE + SUBSTORM_POLEWARD_SURGE * e - ARC_FRACTION_MIDDLE * bandWidth;

      const brightness = stormBrightness(kp) * (1.0 + substorm.growth + SUBSTORM_BRIGHTENING * e);
      U.columnScale.value = brightness;
      U.energy.value = Math.min(stormEnergy(kp) + SUBSTORM_HARDENING * e, 1.0);
      U.redScale.value = stormRed(kp);
      U.foldScale.value = stormFolding(kp) * (1.0 + SUBSTORM_FOLDING * e);
      const patchScale = PATCH_BACKGROUND * smoothstep(3.0, 7.0, kp) + PATCH_RECOVERY * substorm.recovery;
      U.patchScale.value = patchScale;

      self.ambientStrength = (brightness + patchScale) / stormBrightness(5.0);
      return kp;
    };

    const strips = [0, 1, 2].map(() => createMap(CURTAIN_TEXELS, 1, true));
    const curtainPass = Fn(function(){
      const texel = uvec2(instanceIndex, 0).toVar();
      const x = float(instanceIndex).add(0.5).div(CURTAIN_TEXELS);
      curtainAt(x, U).forEach((value, i) => textureStore(strips[i], texel, value));
    })().compute(CURTAIN_TEXELS);

    const patchMap = createMap(PATCH_TEXELS, PATCH_TEXELS, true);
    const texelOf = size => uvec2(instanceIndex.mod(size), instanceIndex.div(size)).toVar();
    const patchPass = Fn(function(){
      const texel = texelOf(PATCH_TEXELS);
      textureStore(patchMap, texel, vec4(patchAt(vec2(texel).add(0.5).div(PATCH_TEXELS), U), 0.0, 0.0, 1.0));
    })().compute(PATCH_TEXELS * PATCH_TEXELS);

    //The march, once for each way round the two maps can be.
    const maps = [createMap(MAP_SIZE, MAP_SIZE, false), createMap(MAP_SIZE, MAP_SIZE, false)];
    const T = {
      fold: texture(strips[0]), brightness: texture(strips[1]), rays: texture(strips[2]), patches: texture(patchMap),
      //One fixed tile, walked through time by the golden ratio in the march.
      blueNoise: texture(assetManager.images.blueNoiseImages[0] || new THREE.DataTexture(new Uint8Array(4), 1, 1))
    };
    const marchPasses = maps.map((target, i) => Fn(function(){
      const texel = texelOf(MAP_SIZE);
      textureStore(target, texel, vec4(marchAt(A, U, T, texel, MAP_SIZE, texture(maps[1 - i])), 1.0));
    })().compute(MAP_SIZE * MAP_SIZE));

    //The map every sky pass samples: zero filled, so no aurora, until the first march.
    this.auroraMap = maps[1];

    let writeIndex = 0;
    let previousTickTime = 0.0;
    let frame = 0;
    this.tick = function(t){
      if(!assetManager.hasLoadedImages) return;
      if(frame === 0) T.blueNoise.value = assetManager.images.blueNoiseImages[0];

      const frameStep = t - previousTickTime;
      const historyUsable = frame > 0 && frameStep > 0.0 && frameStep < AURORA_HISTORY_MAX_GAP_MS;
      const kp = Math.min(Math.max(auroraParameters.activity, 0.0), 9.0);
      const stepSeconds = frame > 0 && frameStep > 0.0 ? Math.min(frameStep * 0.001, AURORA_MAX_CLOCK_STEP_SECONDS) : 0.0;
      updateSubstorm(kp, stepSeconds);
      updateAuroraPlacement();
      auroraClock = (auroraClock + stepSeconds * stormSpeed(kp) * (1.0 + SUBSTORM_SPEEDUP * substorm.expansion)) % AURORA_TIME_WRAP_SECONDS;
      wallClock = (wallClock + stepSeconds) % AURORA_TIME_WRAP_SECONDS;

      U.time.value = auroraClock;
      U.jitter.value.copy(jitterSequence[frame % HALTON_LENGTH]);
      U.frame.value = frame % 4096;
      U.historyBlend.value = historyUsable ? AURORA_HISTORY_BLEND : 1.0;

      //Curtains first; the march reads them.
      renderer.compute(curtainPass);
      //Patches blink on the wall clock: pulsation does not quicken with the storm.
      if(U.patchScale.value > 0.0){
        U.patchTime.value = wallClock;
        renderer.compute(patchPass);
      }
      renderer.compute(marchPasses[writeIndex]);

      self.auroraMap = maps[writeIndex];
      writeIndex = 1 - writeIndex;
      previousTickTime = t;
      ++frame;
    };
    this.firstTick = this.tick;
  }
}
