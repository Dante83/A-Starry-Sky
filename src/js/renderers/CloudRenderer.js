//Marches the clouds once per frame into a map of the upper hemisphere, indexed by
//direction, and publishes it as this.cloudMap. The sky dome, the sun pass and the
//moon pass all sample that one map instead of each running their own ray marcher,
//and because the map does not depend on where the camera is looking, both eyes in
//VR share it and turning the head needs no reprojection.
//
//Two passes per frame:
//  march   -- half resolution, each texel jittered by a sub texel Halton offset and
//             a blue noise start offset that walks in time (cloud-march.glsl).
//  resolve -- full resolution temporal upsample: the new march frame is blended
//             into the reprojected history, clipped to the local neighbourhood so
//             nothing ghosts (cloud-resolve.glsl). Ping-pongs between two targets.
StarrySky.Renderers.CloudRenderer = function(skyDirector){
  const renderer = skyDirector.renderer;
  const assetManager = skyDirector.assetManager;
  const atmosphereLUTLibrary = skyDirector.atmosphereLUTLibrary;
  const atmosphericParameters = assetManager.data.skyAtmosphericParameters;
  const cloudParams = assetManager.data.skyCloud;
  const skyState = skyDirector.skyState;
  const materials = StarrySky.Materials.Clouds;

  //Weight of the new frame where the march put a sample right on a map texel. The
  //resolve scales it by how much sample weight actually landed nearby
  //(CLOUD_TAA_SAMPLE_SHARPNESS in cloud-resolve.glsl), so averaged over the jitter
  //pattern a texel takes about a third of this per frame -- ~0.05, a window of
  //about 20 frames, a third of a second at 60fps. The ray march is noisy right at
  //cloud edges, and at 0.25 (a ~0.18s window) edges visibly boiled in and out. The
  //variance clip still snaps the history to real lighting changes, so a longer
  //window costs little lag.
  const CLOUD_TAA_BLEND = 0.30;

  //A gap longer than this between frames (a backgrounded tab, a debugger pause)
  //means the history no longer describes the sky, so it is thrown away.
  const CLOUD_HISTORY_MAX_GAP_MS = 1000.0;

  //The wind carries the clouds by a smoothed frame step, not by the wall clock. A frame
  //time that straddles the display's refresh lands frames at one and two refreshes at
  //random, so on the wall clock the clouds lurched by one step or two -- and the history,
  //lagging behind each lurch, smeared it into a jiggle. Nobody can tell the clouds drift
  //a few percent slow or fast; everybody can tell when they judder. Weight of the latest
  //frame in the running mean: about a third of a second to follow a real change of pace.
  const CLOUD_TIME_SMOOTHING = 0.05;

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

  //Every cloud texture repeats, so the offset into them can wrap without a seam as
  //long as the wrap is a whole number of every tile. Must be a common multiple of
  //CLOUD_SHAPE_TILE (5km) and CLOUD_WEATHER_TILE (60km), each times any value the
  //quantized cloudShapeScale can take (6 / n), and CLOUD_DETAIL_TILE (200m), in
  //cloud-density.glsl. 360km in single precision still resolves to a few centimetres. Wrapping here, in doubles,
  //keeps the float offset on the GPU small -- the wind alone runs to thousands of
  //kilometres over a <sky-cloud-start-seed>.
  const CLOUD_NOISE_WRAP = 360000.0;
  const wrapNoiseOffset = function(x){
    return x - CLOUD_NOISE_WRAP * Math.floor(x / CLOUD_NOISE_WRAP);
  };

  //Clouds are measured from the observer; the planet centre sits this far below.
  //<sky-camera-height> is in kilometres.
  const observerRadius = (atmosphericParameters.radiusOfEarth + atmosphericParameters.cameraHeight) * 1000.0;

  //Halfway up the tag species, which is where most of the visible cloud is, for the
  //temporal reprojection. The bases (as fractions of the start height, the
  //condensation level) and depths must match CLOUD_STRATUS ... CLOUD_CUMULONIMBUS in
  //cloud-density.glsl.
  const SPECIES_BASE_FRACTIONS = [0.4, 0.8, 1.0, 1.0, 1.0];
  const SPECIES_DEPTHS = [400.0, 700.0, 1500.0, 5000.0, 10000.0];
  //The mid deck's depths, altocumulus and altostratus: MID_CLOUD_DEPTH in cloud-density.glsl.
  const MID_CLOUD_DEPTHS = [250.0, 1500.0];
  const cloudSpeciesMidHeight = function(type){
    const s = Math.min(Math.max(type, 0.0), 1.0) * 4.0;
    const i = Math.min(Math.floor(s), 3);
    const f = s - i;
    const base = cloudParams.startHeight * (SPECIES_BASE_FRACTIONS[i] + f * (SPECIES_BASE_FRACTIONS[i + 1] - SPECIES_BASE_FRACTIONS[i]));
    const top = Math.min(base + SPECIES_DEPTHS[i] + f * (SPECIES_DEPTHS[i + 1] - SPECIES_DEPTHS[i]), cloudParams.endHeight);
    return 0.5 * (base + Math.max(top, base));
  };

  //Checkerboard march: each frame marches half of the march map's texels, alternating,
  //and the resolve fills in the rest from the neighbours and the history. Lighting is
  //nearly all of the cloud cost, so this about halves it, for an effective history
  //twice as long. The parity walks against the jitter: plain alternation, with an
  //even jitter sequence, would pair each jitter offset with the same half forever,
  //and some sample positions would never be visited.
  const CLOUD_CHECKERBOARD = true;
  const checkerboardParity = function(frame){
    return (frame ^ Math.floor(frame / HALTON_LENGTH)) & 1;
  };

  const RESOLVE_SIZE = skyDirector.cloudMapSize;
  const MARCH_SIZE = RESOLVE_SIZE / 2;
  const createTarget = function(size, count = 1){
    const target = new THREE.WebGLRenderTarget(size, size, {
      count: count,
      type: THREE.HalfFloatType,
      format: THREE.RGBAFormat,
      minFilter: THREE.LinearFilter,
      magFilter: THREE.LinearFilter,
      wrapS: THREE.ClampToEdgeWrapping,
      wrapT: THREE.ClampToEdgeWrapping,
      generateMipmaps: false,
      depthBuffer: false,
      stencilBuffer: false
    });
    target.textures.forEach(function(texture){
      texture.colorSpace = THREE.NoColorSpace;
    });
    return target;
  };
  //The march writes two maps: the clouds, and how far away they are, for the resolve
  //to reproject by. Nearest filtering on the depth: blending a cloud's depth with the
  //0 of the clear sky beside it would put its edge anywhere in between.
  const marchTarget = createTarget(MARCH_SIZE, 2);
  if(CLOUD_CHECKERBOARD){
    marchTarget.setSize(MARCH_SIZE / 2, MARCH_SIZE);
  }
  marchTarget.textures[1].minFilter = THREE.NearestFilter;
  marchTarget.textures[1].magFilter = THREE.NearestFilter;

  //Amortized march (cloudAmortizeSide in cloud-march.glsl): the march map persists, so it is
  //full size and ping-pongs between two targets, the one being written never bound as a
  //texture. `side` is the on-screen block (1 / side^2 of those texels marched a frame) and
  //`offscreenSide` the block for directions out of view; set `cloudRenderer.amortize = null`
  //for the plain checkerboard. Live: the targets are made the first time they are used.
  //Changing what the clouds ARE (coverage, species) or jumping the clock should call
  //invalidateHistory(), which marches every texel on the next frame.
  this.amortize = {side: 4, offscreenSide: 8, marginDegrees: 15.0};
  let amortizeTargets = null;
  let amortizeIndex = 0;
  let amortizeReset = true;
  this.invalidateHistory = function(){ amortizeReset = true; };
  const getAmortizeTargets = function(){
    if(!amortizeTargets){
      amortizeTargets = [createTarget(MARCH_SIZE, 2), createTarget(MARCH_SIZE, 2)];
      amortizeTargets.forEach(function(target){
        target.textures[1].minFilter = THREE.NearestFilter;
        target.textures[1].magFilter = THREE.NearestFilter;
      });
    }
    return amortizeTargets;
  };
  let packedTarget = null;
  const getPackedTarget = function(side){
    const size = MARCH_SIZE / side;
    if(!packedTarget || packedTarget.width !== size){
      if(packedTarget){
        packedTarget.dispose();
      }
      packedTarget = createTarget(size, 2);
      packedTarget.textures[1].minFilter = THREE.NearestFilter;
      packedTarget.textures[1].magFilter = THREE.NearestFilter;
    }
    return packedTarget;
  };
  //Where in its block the texel of rank r sits, the inverse of an ordered dither (Bayer)
  //matrix: the rank's most significant base 4 digit is the position's lowest bit, so
  //consecutive frames march texels as far apart in the block as they can be.
  const bayerOffset = function(rank, side, out){
    const bits = Math.round(Math.log2(side));
    let x = 0;
    let y = 0;
    for(let i = 0; i < bits; ++i){
      const digit = (rank >> (2 * (bits - 1 - i))) & 3;
      const yb = digit & 1;
      const xb = ((digit >> 1) ^ yb) & 1;
      x |= xb << i;
      y |= yb << i;
    }
    out[0] = x;
    out[1] = y;
    return out;
  };
  const viewForward = new THREE.Vector3();
  const noJitter = new THREE.Vector2(0.0, 0.0);
  //Sky light for the clouds and the ground under them (cloudMeanSkyRadiance in
  //cloud-march.glsl): three texels, the mean radiance of the clear sky, of the sky
  //with the mid deck, and of everything; and the small map of the mid deck alone that
  //the second is taken from.
  //Full float where the GPU can render to it, so the CPU can read it back (skyLightTint
  //below): half float is only readable where the driver happens to say so.
  const ambientReadable = renderer.extensions.has('EXT_color_buffer_float');
  const ambientTarget = createTarget(1);
  ambientTarget.setSize(3, 1);
  if(ambientReadable){
    ambientTarget.texture.type = THREE.FloatType;
  }
  ambientTarget.texture.minFilter = THREE.NearestFilter;
  ambientTarget.texture.magFilter = THREE.NearestFilter;

  //The colour the clouds give the sky light under them, for whatever lights the world
  //from the CLEAR sky tables (the hemisphere lights in LightingManager, a-faraway-land's
  //photometry): the mean of everything (texel 2) over the mean of the clear sky (texel 0),
  //per channel. Grey under an overcast, near 1 under fair weather cumulus, brighter than 1
  //beside sunlit cloud. Read back a few times a second without stalling where three
  //can (readRenderTargetPixelsAsync), and eased in, since the readback lags a frame or two.
  //
  //Eased EVERY FRAME towards the last readback, not once per readback. Through a fast
  //sunset the ratio moves several percent between readbacks, and stepping it there made
  //a staircase at 7.5 Hz in every light that carries the tint -- which a reader sampling
  //at its own rate (a-faraway-land rescales its captured sky at 4 Hz) saw as an uneven
  //pulse. The weight is per frame: about two thirds of the way in the eight frames
  //between readbacks.
  const SKY_LIGHT_TINT_INTERVAL = 8;
  const SKY_LIGHT_TINT_EASING = 0.12;
  const SKY_LIGHT_TINT_RANGE = [0.02, 4.0];
  //Keeps the ratio at 1 in a truly dark sky, where both means are noise.
  const SKY_LIGHT_TINT_FLOOR = 1e-6;
  this.skyLightTint = new THREE.Vector3(1.0, 1.0, 1.0);
  this.skyLightTintLive = false;
  const skyLightTintTarget = new THREE.Vector3(1.0, 1.0, 1.0);
  const ambientReadback = new Float32Array(12);
  let ambientReadPending = false;
  let ambientPBO = null;
  const applyAmbientReadback = function(){
    const tint = [0.0, 0.0, 0.0];
    for(let c = 0; c < 3; ++c){
      const clear = ambientReadback[c];
      const cloudy = ambientReadback[8 + c];
      if(!isFinite(clear) || !isFinite(cloudy)){
        return;
      }
      const ratio = (Math.max(cloudy, 0.0) + SKY_LIGHT_TINT_FLOOR) / (Math.max(clear, 0.0) + SKY_LIGHT_TINT_FLOOR);
      tint[c] = Math.min(Math.max(ratio, SKY_LIGHT_TINT_RANGE[0]), SKY_LIGHT_TINT_RANGE[1]);
    }
    skyLightTintTarget.set(tint[0], tint[1], tint[2]);
    if(!self.skyLightTintLive){
      self.skyLightTint.copy(skyLightTintTarget);
      self.skyLightTintLive = true;
    }
  };
  const readSkyLightTint = function(){
    if(!ambientReadable || ambientReadPending){
      return;
    }
    //Raw PBO + fence first. three's readRenderTargetPixelsAsync is only async AFTER it has
    //asked gl.getParameter(IMPLEMENTATION_COLOR_READ_TYPE) about a float target, and that
    //query is a synchronous round trip to the GPU process that waits out every queued pass:
    //measured at 21% of the main thread, a 100-250 ms frame every 8th frame at 4K.
    const gl = renderer.getContext();
    if(gl.fenceSync){
      ambientReadPending = true;
      if(!ambientPBO){
        ambientPBO = gl.createBuffer();
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, ambientPBO);
        gl.bufferData(gl.PIXEL_PACK_BUFFER, ambientReadback.byteLength, gl.STREAM_READ);
        gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      }
      const prevTarget = renderer.getRenderTarget();
      renderer.setRenderTarget(ambientTarget);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, ambientPBO);
      gl.readPixels(0, 0, 3, 1, gl.RGBA, gl.FLOAT, 0);
      gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
      renderer.setRenderTarget(prevTarget);
      const sync = gl.fenceSync(gl.SYNC_GPU_COMMANDS_COMPLETE, 0);
      gl.flush();
      const poll = function(){
        const status = gl.clientWaitSync(sync, 0, 0);
        if(status === gl.TIMEOUT_EXPIRED){
          setTimeout(poll, 4);
          return;
        }
        gl.deleteSync(sync);
        if(status !== gl.WAIT_FAILED){
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, ambientPBO);
          gl.getBufferSubData(gl.PIXEL_PACK_BUFFER, 0, ambientReadback);
          gl.bindBuffer(gl.PIXEL_PACK_BUFFER, null);
          applyAmbientReadback();
        }
        ambientReadPending = false;
      };
      poll();
    }
    else if(renderer.readRenderTargetPixelsAsync){
      ambientReadPending = true;
      renderer.readRenderTargetPixelsAsync(ambientTarget, 0, 0, 3, 1, ambientReadback).then(applyAmbientReadback, function(){}).then(function(){
        ambientReadPending = false;
      });
    }
    else{
      renderer.readRenderTargetPixels(ambientTarget, 0, 0, 3, 1, ambientReadback);
      applyAmbientReadback();
    }
  };
  const midSkyTarget = createTarget(32);
  const resolveTargets = [createTarget(RESOLVE_SIZE), createTarget(RESOLVE_SIZE)];
  let writeIndex = 0;

  //The map every sky pass samples. Starts as an untouched target, which WebGL
  //zero fills -- no clouds -- until the first frame has been marched.
  this.cloudMap = resolveTargets[1].texture;

  //Three builds of the march, sharing one set of uniforms: sun only, moon only, and
  //both for twilight (CLOUD_SUN_LIGHT / CLOUD_MOON_LIGHT in cloud-march.glsl). Carrying
  //the moon's lighting through the day cost a quarter of the frame even while it was
  //skipped. All three are compiled on the first tick, so switching never stalls.
  const marchUniforms = materials.cloudMarch.uniforms();
  const marchFragmentShader = materials.cloudMarch.fragmentShader(atmosphereLUTLibrary.atmosphereFunctionsString);
  const createMarchMaterial = function(defines){
    return new THREE.ShaderMaterial({
      uniforms: marchUniforms,
      defines: defines,
      vertexShader: materials.cloudMarch.vertexShader,
      fragmentShader: marchFragmentShader,
      depthTest: false,
      depthWrite: false,
      blending: THREE.NoBlending,
      toneMapped: false
    });
  };
  const marchMaterials = {
    sun: createMarchMaterial({CLOUD_SUN_LIGHT: ''}),
    moon: createMarchMaterial({CLOUD_MOON_LIGHT: ''}),
    both: createMarchMaterial({CLOUD_SUN_LIGHT: '', CLOUD_MOON_LIGHT: ''})
  };
  //The amortized march's merge: a program of its own, so its four maps and the march's
  //eleven never have to fit in one program's texture units together.
  const mergeMaterial = createMarchMaterial({CLOUD_AMORTIZE_MERGE: ''});
  let marchMaterial = marchMaterials.both;
  //A light reaches the clouds while its height plus the horizon dip of the highest deck
  //is above -0.1 (sunCloudFade and moonCloudFade in cloud-march.glsl); the dip is under 0.06 even for a
  //deck 7km up.
  const LIGHT_REACHES_CLOUDS_Y = -0.16;
  //With the sun above the horizon a cloud gets thousands of lux from it at the very least,
  //and a full moon gives a third of one: a millionth, invisible under any exposure that
  //shows the day. Marching the moon's light anyway was half the cloud pass on an afternoon
  //with the moon up -- measured 17 ms of 35 at 4K, since every lit step runs a light march
  //per light. Twilight keeps both, the only time the moon can matter beside the sun.
  const SUN_OUTSHINES_MOON_Y = 0.0;
  const selectMarchMaterial = function(){
    const sunLights = skyState.sun.position.y > LIGHT_REACHES_CLOUDS_Y;
    const moonLights = skyState.moon.position.y > LIGHT_REACHES_CLOUDS_Y &&
                       skyState.sun.position.y <= SUN_OUTSHINES_MOON_Y;
    if(sunLights && moonLights){
      return marchMaterials.both;
    }
    return moonLights ? marchMaterials.moon : marchMaterials.sun;
  };
  marchUniforms.mieInscatteringSum.value = atmosphereLUTLibrary.mieScatteringSum;
  marchUniforms.rayleighInscatteringSum.value = atmosphereLUTLibrary.rayleighScatteringSum;
  marchUniforms.transmittance.value = atmosphereLUTLibrary.transmittance;
  const cloudLUTLibrary = skyDirector.cloudLUTLibrary;
  marchUniforms.cloudBaseNoise.value = cloudLUTLibrary.baseNoise;
  marchUniforms.cloudDetailNoise.value = cloudLUTLibrary.detailNoise;
  marchUniforms.cloudWeatherMap.value = cloudLUTLibrary.weatherMap;
  marchUniforms.cloudObserverRadius.value = observerRadius;
  marchUniforms.cloudCoverage.value = cloudParams.coverage;
  marchUniforms.cloudType.value = cloudParams.type;
  marchUniforms.cloudStartHeight.value = cloudParams.startHeight;
  marchUniforms.cloudEndHeight.value = cloudParams.endHeight;
  marchUniforms.numberOfCloudMarchSteps.value = cloudParams.numberOfRayMarchSteps + 0.0;
  marchUniforms.cloudFadeOutStartPercent.value = cloudParams.fadeOutStartPercent;
  marchUniforms.cloudFadeInEndPercent.value = cloudParams.fadeInEndPercent;
  marchUniforms.cloudCutoffDistance.value = cloudParams.cutoffDistance;
  marchUniforms.midCloudCoverage.value = cloudParams.midCoverage;
  marchUniforms.midCloudType.value = cloudParams.midType;
  marchUniforms.midCloudHeight.value = cloudParams.midHeight;
  //The ground the clouds bounce light off is the ground the scene says it has, in the
  //same linear form LightingManager lights the scene with.
  const groundColor = assetManager.data.skyLighting.groundColor;
  marchUniforms.cloudGroundAlbedo.value.set(
    Math.pow(groundColor.red / 255.0, 2.2),
    Math.pow(groundColor.green / 255.0, 2.2),
    Math.pow(groundColor.blue / 255.0, 2.2)
  );
  //The wind in the noise frame (see cloudNoiseOffset in tick), for the mid deck's
  //rows, which line up across it. Straight along x when there is no wind.
  if(cloudParams.velocity.lengthSq() > 0.0){
    marchUniforms.cloudWindDirection.value.set(cloudParams.velocity.x, cloudParams.velocity.y).normalize();
  }
  marchUniforms.cloudMarchTexelSize.value.set(1.0 / MARCH_SIZE, 1.0 / MARCH_SIZE);

  //The mid deck's shadow on the clouds beneath it (cloud-shadow-map.glsl), baked each
  //frame into a map of the ground around the observer, and mipmapped so the march can
  //blur it by how far below the deck each sample is. Past the edge of the map, the
  //march falls back to the deck's mean.
  //
  //A low cloud looks up its light to where that light crosses the deck, which is its
  //drop below the deck over the light's elevation away: 40km and more at sunset, off
  //the edge of a fixed map. So the map spans that reach for the lowest cloud, from
  //64km (83m texels, finer than the 375m altocumulus cells) with a high light, to
  //240km at the horizon, where a grazing beam averages over many cells anyway.
  const CLOUD_SHADOW_MAP_SIZE = 768;
  const CLOUD_SHADOW_MAP_MIN_EXTENT = 64000.0;
  const CLOUD_SHADOW_MAP_MAX_EXTENT = 240000.0;
  const shadowMapDeckMiddle = cloudParams.midHeight + 0.5 * (MID_CLOUD_DEPTHS[0] + cloudParams.midType * (MID_CLOUD_DEPTHS[1] - MID_CLOUD_DEPTHS[0]));
  const shadowMapExtent = function(){
    //The lower of the lights that are up; the map serves both.
    let lightY = 1.0;
    if(skyState.sun.position.y > -0.1){
      lightY = Math.min(lightY, skyState.sun.position.y);
    }
    if(skyState.moon.position.y > -0.1){
      lightY = Math.min(lightY, skyState.moon.position.y);
    }
    const reach = 2.2 * shadowMapDeckMiddle / Math.max(lightY, 0.05);
    return Math.min(Math.max(reach, CLOUD_SHADOW_MAP_MIN_EXTENT), CLOUD_SHADOW_MAP_MAX_EXTENT);
  };
  const shadowMapTarget = new THREE.WebGLRenderTarget(CLOUD_SHADOW_MAP_SIZE, CLOUD_SHADOW_MAP_SIZE, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    wrapS: THREE.ClampToEdgeWrapping,
    wrapT: THREE.ClampToEdgeWrapping,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  shadowMapTarget.texture.colorSpace = THREE.NoColorSpace;
  const shadowMapMaterial = new THREE.ShaderMaterial({
    uniforms: materials.cloudShadowMap.uniforms(),
    vertexShader: materials.cloudShadowMap.vertexShader,
    fragmentShader: materials.cloudShadowMap.fragmentShader(),
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const shadowMapUniforms = shadowMapMaterial.uniforms;
  //The same uniform objects as the march, so the shadows always belong to the clouds
  //being drawn, wind and all.
  ['cloudBaseNoise', 'cloudDetailNoise', 'cloudWeatherMap', 'cloudCoverage', 'cloudType',
  'cloudStartHeight', 'cloudEndHeight', 'cloudFadeInEndPercent', 'cloudFadeOutStartPercent',
  'cloudCutoffDistance', 'cloudObserverRadius', 'cloudNoiseOffset', 'cloudWindDirection',
  'midCloudCoverage', 'midCloudType', 'midCloudHeight'].forEach(function(name){
    shadowMapUniforms[name] = marchUniforms[name];
  });
  marchUniforms.cloudShadowMap.value = shadowMapTarget.texture;
  const bakeShadowMap = cloudParams.midCoverage > 0.0;

  //Both decks' shadow on the world beneath them (cloud-ground-shadow-map.glsl), for
  //WorldLightingRenderer to hand to the land, the sea and everything on them. Two
  //cascades in the layers of one array, so a reader spends one texture unit on it:
  //  0  fine, 8km across, ~10m texels: a cumulus shadow's edge is the sun's half
  //     degree over the kilometre or two to the cloud base, 10 to 20m.
  //  1  wide, 90km across, for the far ground and the long shadows of a low sun.
  //Both extents divide CLOUD_NOISE_WRAP, so the field wrapping back to zero lands
  //every texel on the same place in the clouds.
  //
  //The clouds never change shape, only slide with the wind, so each cascade is
  //toroidal in the cloud field and a texel stays right wherever the observer goes
  //(see the shader). That leaves only the light to follow, which moves slowly, so
  //each frame bakes one strip of rows of each: the whole of the fine cascade every
  //GROUND_SHADOW_FINE_STRIPS frames, the wide one every GROUND_SHADOW_WIDE_STRIPS.
  //Baking all of both every frame cost about as much as the cloud march itself.
  //
  //...UNLESS THE LIGHT IS MOVING FAST. A texel holds the shadow along the light as it was when
  //its strip was baked, so between bakes it goes stale by however far the light has moved; a
  //strip then slides off and snaps back when its turn comes, and neighbouring strips sit at
  //different points of that cycle. At sky-speed 1 the sun moves ~1e-6 rad a frame and nobody
  //can see it; at sky-speed 40 it was a shadow edge twitching forward and back every 8 frames
  //(measured on peaceful-island, 2026-10-06: 0.32 -> 0.47 -> snap 0.42 -> 0.58 -> snap 0.51 at
  //one fixed spot). So the number of strips baked a frame follows the light: see tickGroundShadow.
  //
  //The map's size is 768 texels times <sky-cloud-shadow-resolution> (a multiplier, default 1,
  //like <sky-cloud-resolution>). Halving it quarters the bake.
  const GROUND_SHADOW_MAP_SIZE = Math.max(64, Math.round(768 * (cloudParams.shadowResolution || 1.0)));
  const GROUND_SHADOW_FINE_EXTENT = 8000.0;
  const GROUND_SHADOW_WIDE_EXTENT = 90000.0;
  const GROUND_SHADOW_FINE_STRIPS = 8;
  const GROUND_SHADOW_WIDE_STRIPS = 16;
  //A jump further than this in one frame (a teleport) re-bakes everything at once.
  const GROUND_SHADOW_JUMP_FRACTION = 0.125;
  //How stale a texel may get from the light moving before its strip is re-baked: this fraction
  //of a texel of sideways drift, for the highest cloud the map can see.
  const GROUND_SHADOW_MAX_DRIFT_TEXELS = 0.05;
  //The plane the map lives on: the lowest base any low cloud can have (stratus, at
  //SPECIES_BASE_FRACTIONS[0] of the start height), else the mid deck's base.
  const groundShadowPlaneHeight = cloudParams.coverage > 0.0 ?
    cloudParams.startHeight * SPECIES_BASE_FRACTIONS[0] : cloudParams.midHeight;
  const bakeGroundShadowMap = cloudParams.coverage > 0.0 || cloudParams.midCoverage > 0.0;
  const groundShadowTarget = new THREE.WebGLArrayRenderTarget(GROUND_SHADOW_MAP_SIZE, GROUND_SHADOW_MAP_SIZE, 2, {
    type: THREE.HalfFloatType,
    format: THREE.RGBAFormat,
    minFilter: THREE.LinearMipmapLinearFilter,
    magFilter: THREE.LinearFilter,
    //Toroidal: the mips and the bilinear taps run straight across the wrap.
    wrapS: THREE.RepeatWrapping,
    wrapT: THREE.RepeatWrapping,
    generateMipmaps: true,
    depthBuffer: false,
    stencilBuffer: false
  });
  groundShadowTarget.texture.colorSpace = THREE.NoColorSpace;
  const groundShadowMaterial = new THREE.ShaderMaterial({
    uniforms: materials.cloudGroundShadowMap.uniforms(),
    vertexShader: materials.cloudGroundShadowMap.vertexShader,
    fragmentShader: materials.cloudGroundShadowMap.fragmentShader(),
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const groundShadowUniforms = groundShadowMaterial.uniforms;
  ['cloudBaseNoise', 'cloudDetailNoise', 'cloudWeatherMap', 'cloudCoverage', 'cloudType',
  'cloudStartHeight', 'cloudEndHeight', 'cloudFadeInEndPercent', 'cloudFadeOutStartPercent',
  'cloudCutoffDistance', 'cloudObserverRadius', 'cloudNoiseOffset', 'cloudWindDirection',
  'midCloudCoverage', 'midCloudType', 'midCloudHeight'].forEach(function(name){
    groundShadowUniforms[name] = marchUniforms[name];
  });
  groundShadowUniforms.groundShadowPlaneHeight.value = groundShadowPlaneHeight;

  const groundShadowCascades = [
    {extent: GROUND_SHADOW_FINE_EXTENT, strips: GROUND_SHADOW_FINE_STRIPS},
    {extent: GROUND_SHADOW_WIDE_EXTENT, strips: GROUND_SHADOW_WIDE_STRIPS}
  ];
  const groundShadowLightsOn = function(position){
    return position.y > LIGHT_REACHES_CLOUDS_Y ? 1.0 : 0.0;
  };
  //Both windows centre where the observer's own ray to the light crosses the plane --
  //kilometres towards a low sun, and the ground around them looks its shadows up
  //there. Centred on the observer instead, a low sun sent every lookup off the fine
  //cascade into the wide one's 100m texels, and the shadows came out as squares.
  //Capped, so a grazing light still keeps the observer inside the wide window.
  const GROUND_SHADOW_MAX_CENTRE_SHIFT = 0.4 * GROUND_SHADOW_WIDE_EXTENT;
  const groundShadowCentre = new THREE.Vector2();
  const updateGroundShadowCentre = function(){
    const light = skyState.sun.position.y > LIGHT_REACHES_CLOUDS_Y ? skyState.sun.position : skyState.moon.position;
    const reach = groundShadowPlaneHeight / Math.max(light.y, 0.05);
    groundShadowCentre.set(light.x * reach, light.z * reach);
    const shift = groundShadowCentre.length();
    if(shift > GROUND_SHADOW_MAX_CENTRE_SHIFT){
      groundShadowCentre.multiplyScalar(GROUND_SHADOW_MAX_CENTRE_SHIFT / shift);
    }
  };
  let groundShadowNeedsFullBake = true;
  const previousGroundShadowOffset = new THREE.Vector2();
  let previousSunOn = -1.0;
  let previousMoonOn = -1.0;

  //Where the plane stops describing the air above it: from the real base of the low
  //deck's species (or the mid deck's base) to the top of the highest deck. Between the
  //plane and that base a point is still under the clouds, and reads the plane through
  //its own ray to the light.
  const baseFraction = (function(){
    const s = Math.min(Math.max(cloudParams.type, 0.0), 1.0) * 4.0;
    const i = Math.min(Math.floor(s), 3);
    return SPECIES_BASE_FRACTIONS[i] + (s - i) * (SPECIES_BASE_FRACTIONS[i + 1] - SPECIES_BASE_FRACTIONS[i]);
  })();
  const groundShadowFade = new THREE.Vector2(
    cloudParams.coverage > 0.0 ? cloudParams.startHeight * baseFraction : cloudParams.midHeight,
    cloudParams.midCoverage > 0.0 ? cloudParams.midHeight + MID_CLOUD_DEPTHS[1] : cloudParams.endHeight
  );
  groundShadowFade.y = Math.max(groundShadowFade.y, groundShadowFade.x + 1.0);

  //What WorldLightingRenderer publishes. The vec4s are live, updated every frame.
  this.groundShadow = {
    fade: groundShadowFade,
    enabled: bakeGroundShadowMap,
    ready: false,
    texture: groundShadowTarget.texture,
    planeHeight: groundShadowPlaneHeight,
    observerRadius: observerRadius,
    cascades: [new THREE.Vector4(), new THREE.Vector4()],
    centre: groundShadowCentre,
    //Diagnostics: how many strips of each cascade the last frame re-baked (1 = the idle rate).
    stripsPerFrame: [1, 1],
    resolution: GROUND_SHADOW_MAP_SIZE
  };
  //One cascade: all of it, or `count` strips from strip `first` on (wrapping round).
  const renderGroundShadowRows = function(index, y, rows){
    if(rows <= 0){
      return;
    }
    groundShadowTarget.scissor.set(0, y, GROUND_SHADOW_MAP_SIZE, rows);
    groundShadowTarget.scissorTest = true;
    renderer.setRenderTarget(groundShadowTarget, index);
    renderer.render(scene, camera);
  };
  const bakeGroundShadowCascade = function(index, whole, first, count){
    const cascade = groundShadowCascades[index];
    const offset = marchUniforms.cloudNoiseOffset.value;
    groundShadowUniforms.groundShadowCascade.value.set(offset.x, offset.y, cascade.extent, 0.0);
    quad.material = groundShadowMaterial;
    if(whole || count >= cascade.strips){
      groundShadowTarget.scissorTest = false;
      renderer.setRenderTarget(groundShadowTarget, index);
      renderer.render(scene, camera);
    }
    else{
      //Consecutive strips are one scissored render (two across the wrap), not one apiece:
      //every render into this target regenerates its mips.
      const rows = Math.ceil(GROUND_SHADOW_MAP_SIZE / cascade.strips);
      const head = Math.min(count, cascade.strips - first);
      renderGroundShadowRows(index, first * rows, Math.min(head * rows, GROUND_SHADOW_MAP_SIZE - first * rows));
      renderGroundShadowRows(index, 0, (count - head) * rows);
    }
    groundShadowTarget.scissorTest = false;
  };
  //How fast the shadows are sliding because the LIGHT moves: a cloud h meters above the
  //plane lands h * (light.xz / light.y) away from where it stands, so the change of that ratio
  //is the drift per meter of height. Fast attack, slow release, so a burst of motion is met at
  //once and the bake rate does not flicker frame to frame.
  const previousSunLight = new THREE.Vector3();
  const previousMoonLight = new THREE.Vector3();
  let groundShadowLightKnown = false;
  let groundShadowDriftRate = 0.0;
  const groundShadowStripCursor = [0, 0];
  const lightDrift = function(current, previous){
    const cy = Math.max(current.y, 0.05);
    const py = Math.max(previous.y, 0.05);
    return Math.hypot(current.x / cy - previous.x / py, current.z / cy - previous.z / py);
  };
  //The highest cloud above the plane: its shadow is the one that slides furthest.
  const groundShadowLever = Math.max(groundShadowFade.y - groundShadowPlaneHeight, 1.0);
  //Strips this cascade needs this frame so no texel drifts more than the allowance before its
  //strip comes round again: a full cycle of strips/k frames must stay under it.
  const groundShadowStripsNeeded = function(cascade){
    const allowance = GROUND_SHADOW_MAX_DRIFT_TEXELS * cascade.extent / GROUND_SHADOW_MAP_SIZE;
    const perFrame = groundShadowDriftRate * groundShadowLever;
    if(!(perFrame > 0.0)){
      return 1;
    }
    return Math.min(cascade.strips, Math.max(1, Math.ceil(cascade.strips * perFrame / allowance)));
  };
  const tickGroundShadow = function(){
    if(!bakeGroundShadowMap){
      return;
    }
    const offset = marchUniforms.cloudNoiseOffset.value;
    const sunOn = groundShadowLightsOn(skyState.sun.position);
    const moonOn = groundShadowLightsOn(skyState.moon.position);
    updateGroundShadowCentre();
    groundShadowUniforms.groundShadowCentre.value.copy(groundShadowCentre);
    groundShadowUniforms.groundShadowSunOn.value = sunOn;
    groundShadowUniforms.groundShadowMoonOn.value = moonOn;
    //A light coming up or going down changes every texel at once, and so does a jump.
    let jump = offset.x - previousGroundShadowOffset.x;
    jump -= CLOUD_NOISE_WRAP * Math.round(jump / CLOUD_NOISE_WRAP);
    let jumpY = offset.y - previousGroundShadowOffset.y;
    jumpY -= CLOUD_NOISE_WRAP * Math.round(jumpY / CLOUD_NOISE_WRAP);
    if(Math.max(Math.abs(jump), Math.abs(jumpY)) > GROUND_SHADOW_JUMP_FRACTION * GROUND_SHADOW_FINE_EXTENT ||
      sunOn !== previousSunOn || moonOn !== previousMoonOn){
      groundShadowNeedsFullBake = true;
    }
    let drift = 0.0;
    if(groundShadowLightKnown){
      if(sunOn > 0.5){
        drift = Math.max(drift, lightDrift(skyState.sun.position, previousSunLight));
      }
      if(moonOn > 0.5){
        drift = Math.max(drift, lightDrift(skyState.moon.position, previousMoonLight));
      }
    }
    groundShadowDriftRate = Math.max(drift, groundShadowDriftRate * 0.9);
    previousSunLight.copy(skyState.sun.position);
    previousMoonLight.copy(skyState.moon.position);
    groundShadowLightKnown = true;
    for(let i = 0; i < 2; ++i){
      const cascade = groundShadowCascades[i];
      const count = groundShadowNeedsFullBake ? cascade.strips : groundShadowStripsNeeded(cascade);
      bakeGroundShadowCascade(i, groundShadowNeedsFullBake, groundShadowStripCursor[i], count);
      groundShadowStripCursor[i] = (groundShadowStripCursor[i] + count) % cascade.strips;
      self.groundShadow.stripsPerFrame[i] = count;
    }
    groundShadowNeedsFullBake = false;
    previousGroundShadowOffset.copy(offset);
    previousSunOn = sunOn;
    previousMoonOn = moonOn;

    for(let i = 0; i < 2; ++i){
      const cascade = groundShadowCascades[i];
      self.groundShadow.cascades[i].set(offset.x, offset.y, cascade.extent, cascade.extent / GROUND_SHADOW_MAP_SIZE);
    }
    self.groundShadow.ready = true;
  };

  const resolveMaterial = new THREE.ShaderMaterial({
    uniforms: materials.cloudResolve.uniforms(),
    vertexShader: materials.cloudResolve.vertexShader,
    fragmentShader: materials.cloudResolve.fragmentShader,
    depthTest: false,
    depthWrite: false,
    blending: THREE.NoBlending,
    toneMapped: false
  });
  const resolveUniforms = resolveMaterial.uniforms;
  resolveUniforms.cloudMarchMap.value = marchTarget.texture;
  resolveUniforms.cloudMarchDepth.value = marchTarget.textures[1];
  resolveUniforms.cloudMarchSize.value.set(MARCH_SIZE, MARCH_SIZE);
  resolveUniforms.cloudMarchTexelSize.value.set(1.0 / MARCH_SIZE, 1.0 / MARCH_SIZE);
  resolveUniforms.cloudResolveSize.value.set(RESOLVE_SIZE, RESOLVE_SIZE);
  resolveUniforms.cloudReprojectionHeight.value = cloudSpeciesMidHeight(cloudParams.type);
  resolveUniforms.cloudMidReprojectionHeight.value = shadowMapDeckMiddle;
  resolveUniforms.cloudMidSplitHeight.value = cloudParams.midCoverage > 0.0 ? cloudParams.midHeight : 1e9;
  resolveUniforms.cloudEarthRadius.value = observerRadius;
  resolveUniforms.cloudCutoffDistance.value = cloudParams.cutoffDistance;

  //One quad in clip space, drawn with a bare camera whose matrices are identity.
  const scene = new THREE.Scene();
  const camera = new THREE.Camera();
  const quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2), marchMaterial);
  quad.frustumCulled = false;
  scene.add(quad);

  const previousCameraPosition = new THREE.Vector3();
  let previousCloudTime = 0.0;
  let previousTickTime = 0.0;
  let smoothedFrameStep = 1000.0 / 60.0;
  let cloudClock = 0.0;
  let frame = 0;

  const self = this;
  let assetsNotReadyYet = true;
  this.tick = function(t){
    if(assetsNotReadyYet){
      self.firstTick(t);
      return;
    }

    //Same state juggling as the sun and moon targets: never let an offscreen pass
    //render through the XR camera or trigger a shadow map update.
    const initialRenderTarget = renderer.getRenderTarget();
    const currentXrEnabled = renderer.xr.enabled;
    const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;

    const amortize = (self.amortize && self.amortize.side > 1) ? self.amortize : null;
    const amortizeCycle = amortize ? amortize.side * amortize.side : 1;
    //A texel is marched every amortizeCycle frames, so step the jitter one further each
    //cycle -- otherwise, with the cycle a multiple of the sequence, it lands on the same
    //sub texel offset every time and the resolve never builds detail between texels.
    const jitter = (amortize && amortize.jitter === false) ? noJitter :
      jitterSequence[(frame + Math.floor(frame / amortizeCycle)) % HALTON_LENGTH];
    const frameStep = t - previousTickTime;
    const frameStepUsable = frame > 0 && frameStep > 0.0 && frameStep < CLOUD_HISTORY_MAX_GAP_MS;
    if(frameStepUsable){
      smoothedFrameStep += (frameStep - smoothedFrameStep) * CLOUD_TIME_SMOOTHING;
      cloudClock += smoothedFrameStep;
    }
    const cloudTime = cloudParams.startSeed + cloudClock;
    const deltaTime = cloudTime - previousCloudTime;

    //The sky frame is three's world frame with x and z swapped and negated
    //(see vertex.glsl), so that is how the camera is carried into it.
    const cameraPosition = skyDirector.globalCameraPosition;
    const cameraSkyX = -cameraPosition.z;
    const cameraSkyZ = -cameraPosition.x;

    //March
    marchUniforms.sunHorizonFade.value = skyState.sun.horizonFade;
    marchUniforms.moonHorizonFade.value = skyState.moon.horizonFade;
    marchUniforms.scatteringSunIntensity.value = skyState.sun.intensity * atmosphericParameters.solarIntensity / 1367.0;
    marchUniforms.scatteringMoonIntensity.value = skyState.moon.intensity * atmosphericParameters.lunarMaxIntensity / 29.0;
    marchUniforms.cloudJitter.value.copy(jitter);
    marchUniforms.cloudFrame.value = frame % 4096;
    const parity = (CLOUD_CHECKERBOARD && !amortize) ? checkerboardParity(frame) : -1;
    //Where we are over the cloud field: the camera's own position, minus how far the
    //wind has carried the field (velocity * cloudTime / 500 meters, as it always was).
    const windScaleTotal = cloudTime / 500.0;
    marchUniforms.cloudNoiseOffset.value.set(
      wrapNoiseOffset(cameraSkyX - cloudParams.velocity.x * windScaleTotal),
      wrapNoiseOffset(cameraSkyZ - cloudParams.velocity.y * windScaleTotal)
    );

    if(bakeShadowMap){
      const extent = shadowMapExtent();
      shadowMapUniforms.cloudShadowMapExtent.value = extent;
      marchUniforms.cloudShadowMapExtent.value = extent;
      quad.material = shadowMapMaterial;
      renderer.setRenderTarget(shadowMapTarget);
      renderer.render(scene, camera);
    }
    tickGroundShadow();

    marchMaterial = selectMarchMaterial();

    //Sky light first, from the last frame's maps; then the mid deck alone, for next
    //frame's sky light; then the march itself. No pass may have its own target bound
    //as a texture, even unread -- WebGL refuses the draw as a feedback loop.
    quad.material = marchMaterial;
    marchUniforms.cloudPreviousMap.value = self.cloudMap;
    marchUniforms.cloudMidSkyMap.value = midSkyTarget.texture;
    marchUniforms.cloudAmbientMap.value = null;
    marchUniforms.cloudAmbientPass.value = true;
    renderer.setRenderTarget(ambientTarget);
    renderer.render(scene, camera);
    marchUniforms.cloudAmbientPass.value = false;
    marchUniforms.cloudAmbientMap.value = ambientTarget.texture;
    if(frame % SKY_LIGHT_TINT_INTERVAL === 0){
      readSkyLightTint();
    }
    if(self.skyLightTintLive){
      self.skyLightTint.lerp(skyLightTintTarget, SKY_LIGHT_TINT_EASING);
    }

    if(cloudParams.midCoverage > 0.0){
      marchUniforms.cloudMidSkyPass.value = true;
      marchUniforms.cloudMidSkyMap.value = null;
      renderer.setRenderTarget(midSkyTarget);
      renderer.render(scene, camera);
      marchUniforms.cloudMidSkyPass.value = false;
    }

    //A cloud now at P, relative to the camera, was at P - wind * dt in the world last
    //frame, and the camera itself moved -- so relative to last frame's camera it sat at
    //P + (camera motion) - (wind motion). The wind term mirrors the offset in the density
    //functions, velocity * cloudTime / 500. The resolve's history and the amortized
    //march's carried texels both move by it.
    const historyUsable = frameStepUsable;
    const windScale = deltaTime / 500.0;
    resolveUniforms.cloudReprojectionShift.value.set(
      (cameraSkyX - previousCameraPosition.x) - cloudParams.velocity.x * windScale,
      0.0,
      (cameraSkyZ - previousCameraPosition.z) - cloudParams.velocity.y * windScale
    );

    let marchMap = marchTarget;
    let amortizePacked = false;
    if(amortize){
      const targets = getAmortizeTargets();
      marchMap = targets[amortizeIndex];
      const full = amortizeReset || !historyUsable;
      amortizePacked = !full;
      marchUniforms.cloudAmortizeSide.value = full ? 0 : amortize.side;
      bayerOffset(frame % amortizeCycle, amortize.side, marchUniforms.cloudAmortizeOffset.value);
      marchUniforms.cloudAmortizeOffscreenSide.value = amortize.offscreenSide || amortize.side;
      marchUniforms.cloudAmortizeFrame.value = frame;
      marchUniforms.cloudAmortizeHistory.value = targets[1 - amortizeIndex].textures[0];
      marchUniforms.cloudAmortizeHistoryDepth.value = targets[1 - amortizeIndex].textures[1];
      marchUniforms.cloudAmortizeShift.value.copy(resolveUniforms.cloudReprojectionShift.value);
      marchUniforms.cloudAmortizeHeight.value = resolveUniforms.cloudReprojectionHeight.value;
      marchUniforms.cloudAmortizeMidHeight.value = resolveUniforms.cloudMidReprojectionHeight.value;
      marchUniforms.cloudAmortizeMidSplit.value = resolveUniforms.cloudMidSplitHeight.value;
      //On screen: the view cone's half diagonal plus a margin, for a turning head. The sky
      //frame is three's world frame with x and z swapped and negated.
      const viewCamera = skyDirector.camera;
      if(viewCamera && viewCamera.isPerspectiveCamera){
        viewCamera.getWorldDirection(viewForward);
        marchUniforms.cloudViewForward.value.set(-viewForward.z, viewForward.y, -viewForward.x);
        const tanHalfV = Math.tan(0.5 * viewCamera.fov * Math.PI / 180.0);
        const tanHalfH = tanHalfV * viewCamera.aspect;
        const halfDiagonal = Math.atan(Math.sqrt(tanHalfV * tanHalfV + tanHalfH * tanHalfH));
        const halfAngle = halfDiagonal + (amortize.marginDegrees || 0.0) * Math.PI / 180.0;
        marchUniforms.cloudViewCosHalfAngle.value = halfAngle >= Math.PI ? -2.0 : Math.cos(halfAngle);
      }
      else{
        marchUniforms.cloudViewCosHalfAngle.value = -2.0;   //no camera: everything is on screen
      }
      amortizeReset = false;
    }
    marchUniforms.cloudCheckerboardParity.value = parity;
    if(amortizePacked){
      //The march proper, one texel per block into the packed target; then the merge,
      //a small program of its own, writes the whole persistent map.
      const packed = getPackedTarget(amortize.side);
      renderer.setRenderTarget(packed);
      renderer.render(scene, camera);
      marchUniforms.cloudAmortizePacked.value = packed.textures[0];
      marchUniforms.cloudAmortizePackedDepth.value = packed.textures[1];
      quad.material = mergeMaterial;
      renderer.setRenderTarget(marchMap);
      renderer.render(scene, camera);
      marchUniforms.cloudAmortizePacked.value = null;
      marchUniforms.cloudAmortizePackedDepth.value = null;
    }
    else{
      renderer.setRenderTarget(marchMap);
      renderer.render(scene, camera);
    }
    marchUniforms.cloudCheckerboardParity.value = -1;
    marchUniforms.cloudAmortizeSide.value = 0;
    marchUniforms.cloudAmortizeHistory.value = null;
    marchUniforms.cloudAmortizeHistoryDepth.value = null;
    if(amortize){
      amortizeIndex = 1 - amortizeIndex;
    }
    resolveUniforms.cloudMarchMap.value = marchMap.textures[0];
    resolveUniforms.cloudMarchDepth.value = marchMap.textures[1];
    resolveUniforms.cloudJitter.value.copy(jitter);
    resolveUniforms.cloudCheckerboardParity.value = parity;
    resolveUniforms.cloudHistoryBlend.value = historyUsable ? CLOUD_TAA_BLEND : 1.0;
    resolveUniforms.cloudHistoryMap.value = resolveTargets[1 - writeIndex].texture;

    quad.material = resolveMaterial;
    renderer.setRenderTarget(resolveTargets[writeIndex]);
    renderer.render(scene, camera);

    self.cloudMap = resolveTargets[writeIndex].texture;
    writeIndex = 1 - writeIndex;

    previousCameraPosition.set(cameraSkyX, 0.0, cameraSkyZ);
    previousCloudTime = cloudTime;
    previousTickTime = t;
    ++frame;

    renderer.xr.enabled = currentXrEnabled;
    renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
    renderer.setRenderTarget(initialRenderTarget);
  };

  this.firstTick = function(t){
    if(!assetManager.hasLoadedImages){
      return;
    }

    //These are live references into the sky state, so they only need hooking up once.
    marchUniforms.sunPosition.value = skyState.sun.position;
    marchUniforms.moonPosition.value = skyState.moon.position;
    marchUniforms.moonLightColor.value = skyState.moon.lightingModifier;
    shadowMapUniforms.sunPosition.value = skyState.sun.position;
    shadowMapUniforms.moonPosition.value = skyState.moon.position;
    groundShadowUniforms.sunPosition.value = skyState.sun.position;
    groundShadowUniforms.moonPosition.value = skyState.moon.position;

    //One fixed tile. The march walks it through time with the golden ratio itself,
    //which averages out far more evenly than hopping between random tiles.
    marchUniforms.blueNoiseTexture.value = assetManager.images.blueNoiseImages[0];

    //Compile every build of the march now, on a cheap one texel draw each, so the
    //switch at dawn and dusk does not stall a frame.
    const initialRenderTarget = renderer.getRenderTarget();
    const currentXrEnabled = renderer.xr.enabled;
    const currentShadowAutoUpdate = renderer.shadowMap.autoUpdate;
    renderer.xr.enabled = false;
    renderer.shadowMap.autoUpdate = false;
    marchUniforms.cloudAmbientPass.value = true;
    marchUniforms.cloudAmortizeSide.value = 1;   //the merge divides by it
    [marchMaterials.sun, marchMaterials.moon, marchMaterials.both, mergeMaterial].forEach(function(material){
      quad.material = material;
      renderer.setRenderTarget(ambientTarget);
      renderer.render(scene, camera);
    });
    marchUniforms.cloudAmortizeSide.value = 0;
    marchUniforms.cloudAmbientPass.value = false;
    renderer.xr.enabled = currentXrEnabled;
    renderer.shadowMap.autoUpdate = currentShadowAutoUpdate;
    renderer.setRenderTarget(initialRenderTarget);

    assetsNotReadyYet = false;
    self.tick(t);
  };
};
