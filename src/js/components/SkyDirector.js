StarrySky.SkyDirector = function(parentComponent, webWorkerURI){
  this.skyDirectorWASMIsReady = false;
  this.skyInterpolatorWASMIsReady = false;
  this.assetManagerInitialized = false;
  this.lightingManager = false;
  this.skyState;
  this.EVENT_INITIALIZE_SKY_STATE = 0;
  this.EVENT_INITIALIZATION_SKY_STATE_RESPONSE = 1;
  this.EVENT_UPDATE_LATEST_SKY_STATE = 2;
  this.EVENT_RETURN_LATEST_SKY_STATE = 3;
  this.EVENT_INITIALIZE_AUTOEXPOSURE = 4;
  this.EVENT_INITIALIZATION_AUTOEXPOSURE_RESPONSE = 5;
  this.EVENT_UPDATE_AUTOEXPOSURE = 6;
  this.EVENT_RETURN_AUTOEXPOSURE = 7;
  this.EVENT_REQUEST_METEORS = 8;
  this.EVENT_RETURN_METEORS = 9;
  const RADIUS_OF_SKY = 5000.0;
  const BYTES_PER_32_BIT_FLOAT = 4;
  const NUMBER_OF_FLOATS = 27;
  const NUMBER_OF_ROTATIONAL_OBJECTS = 7;
  const NUMBER_OF_HORIZON_FADES = 2;
  const NUMBER_OF_PARALLACTIC_ANGLES = 1;
  const NUMBER_OF_LUNAR_ECLIPSE_UNIFORMS = 8;
  const NUMBER_OF_ROTATIONAL_TRANSFORMATIONS = NUMBER_OF_ROTATIONAL_OBJECTS * 2;
  const NUMBER_OF_ROTATION_OUTPUT_VALUES = NUMBER_OF_ROTATIONAL_OBJECTS * 3;
  const START_OF_LUNAR_ECLIPSE_INDEX = NUMBER_OF_HORIZON_FADES + NUMBER_OF_PARALLACTIC_ANGLES;
  const NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES = NUMBER_OF_HORIZON_FADES + NUMBER_OF_PARALLACTIC_ANGLES + NUMBER_OF_LUNAR_ECLIPSE_UNIFORMS;
  const NUMBER_OF_LINEAR_INTERPOLATIONS = 12;
  const NUMBER_OF_LIGHTING_COLOR_CHANNELS = 25;
  const NUMBER_OF_LIGHTING_OUT_VALUES = 35;
  const LINEAR_ARRAY_START = NUMBER_OF_ROTATIONAL_TRANSFORMATIONS + 1;
  const LINEAR_ARRAY_END = LINEAR_ARRAY_START + NUMBER_OF_LINEAR_INTERPOLATIONS + 1;
  const COLOR_ARRAY_START = LINEAR_ARRAY_END + 1;
  const COLOR_ARRAY_END = COLOR_ARRAY_START + NUMBER_OF_LIGHTING_COLOR_CHANNELS + 1;
  const TOTAL_BYTES_FOR_WORKER_BUFFERS = BYTES_PER_32_BIT_FLOAT * NUMBER_OF_FLOATS;
  const ONE_MINUTE = 60.0;
  const HALF_A_SECOND = 0.5;
  const FOUR_SECONDS = 4.0;
  const TWENTY_MINUTES = 20.0 * ONE_MINUTE;
  const PI_OVER_TWO = Math.PI * 0.5;
  const DEG_2_RAD = 0.017453292519943295769236907684886;
  let transferableInitialStateBuffer = new ArrayBuffer(TOTAL_BYTES_FOR_WORKER_BUFFERS);
  this.transferableFinalStateBuffer = new ArrayBuffer(TOTAL_BYTES_FOR_WORKER_BUFFERS);
  this.finalStateFloat32Array = new Float32Array(this.transferableFinalStateBuffer);
  this.astroPositions_0_ptr;
  this.astroPositions_f_ptr;
  this.rotatedAstroPositions_ptr;
  this.rotatedAstroPositions;
  this.astronomicalLinearValues_0_ptr;
  this.astronomicalLinearValues_f_ptr;
  this.astronomicalLinearValues_ptr;
  this.astronomicalLinearValues;
  this.rotatedAstroDependentValues;
  this.lightingColorValues_0_ptr;
  this.lightingColorValues_f_ptr;
  this.lightingColorValues_ptr;
  this.finalLSRT;
  this.speed;
  this.interpolationT = 0.0;
  //When the current stretch between two worker states began. The engine keeps time in 32 bit floats, so it
  //is only told the time since then: hours into a session the full clock would move the sky in visible steps.
  this.initialAstronomicalT = 0.0;
  this.finalAstronomicalT = TWENTY_MINUTES;
  this.exposureT = 0.0;
  this.time = 0.0;
  this.interpolatedSkyIntensityMagnitude = 1.0;
  this.ready = false;
  this.parentComponent = parentComponent;
  this.renderer = parentComponent.el.sceneEl.renderer;
  this.scene = parentComponent.el.sceneEl.object3D;
  this.assetManager;
  this.LUTLibraries;
  this.renderers;
  this.interpolator = null;
  this.camera;
  this.pixelsPerRadian;
  this.atmosphereLUTLibrary;
  this.stellarLUTLibrary;
  this.sunRendererSize;
  this.moonRendererSize;
  this.dominantLightIsSun0;
  this.dominantLightIsSunf;
  this.dominantLightY0;
  this.dominantLightYf;
  this.exposureVariables = {
    sunPosition: new THREE.Vector3(),
    moonPosition: new THREE.Vector3(),
    sunHorizonFade: 0.0,
    moonHorizonFade: 0.0,
    exposureCoefficient0: 0.0,
    starsExposure: 0.0,
    moonExposure: 0.0,
    exposureCoefficientf: 0.0,
  };
  let transferableIntialLightingFloat32Array;
  this.transferableSkyFinalLightingBuffer;
  this.transferableSkyFinalLightingFloat32Array;
  this.lightingColorBufferf;
  this.lightingColorArrayf;
  this.currentCameraLookAtTarget = new THREE.Vector3();
  this.previousCameraLookAtVector = new THREE.Vector3();
  this.clonedPreviousCameraLookAtVector = new THREE.Vector3();
  this.previousCameraHeight = 0.0;
  this.lookAtInterpolationQuaternion = new THREE.Quaternion();
  this.lookAtInterpolatedQuaternion = new THREE.Quaternion();
  this.randomBlueNoiseTexture = 0;
  this.sunRadius;
  this.moonRadius;
  this.distanceForSolarEclipse;
  // Temporal EMA state for the per-frame jittered Eclipse-Shadow LuT samples.
  // Seeded on the first sampling pass after the LuT is available.
  this._eclipseLutEmaR = 1.0;
  this._eclipseLutEmaG = 1.0;
  this._eclipseLutEmaB = 1.0;
  this._eclipseLutEmaInit = false;

  //Set up our web assembly hooks
  const self = this;

  //Called from the asset manager when all of our assets have finished loading
  //Also colled when our local web assembly has finished loading as both are pre-requisites
  //for running the responses produced by our web worker
  this.initializeSkyDirectorWebWorker = function(){
    if(self.assetManagerInitialized && self.skyInterpolatorWASMIsReady){
      self.sunRadius = Math.sin(this.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5);
      self.moonRadius = Math.sin(this.assetManager.data.skyAtmosphericParameters.moonAngularDiameter * DEG_2_RAD * 0.5);
      self.distanceForSolarEclipse = 2.0 * Math.SQRT2 * Math.max(self.sunRadius, self.moonRadius);

      //Post our message to the web worker to get the initial state of our sky
      self.webAssemblyWorker.postMessage({
        eventType: self.EVENT_INITIALIZE_SKY_STATE,
        latitude: self.assetManager.data.skyLocationData.latitude,
        longitude: self.assetManager.data.skyLocationData.longitude,
        date: self.assetManager.data.skyTimeData.date,
        utcOffset: self.assetManager.data.skyTimeData.utcOffset,
        transferableInitialStateBuffer: transferableInitialStateBuffer,
        transferableFinalStateBuffer: self.transferableFinalStateBuffer
      }, [transferableInitialStateBuffer, self.transferableFinalStateBuffer]);

      //Iitialize one of our key constants
      const BASE_RADIUS_OF_SUN = self.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5;

      //Initialize our LUTs
      self.atmosphereLUTLibrary = new StarrySky.LUTlibraries.AtmosphericLUTLibrary(self.assetManager.data, self.renderer, self.scene);
      if(self.assetManager.data.skyCloud.cloudsEnabled){
        self.cloudLUTLibrary = new StarrySky.LUTlibraries.CloudLUTLibrary(self.assetManager.data, self.renderer, self.scene);
      }
    }
  }

  this.initializeRenderers = function(){
    if(self.assetManagerInitialized && self.skyDirectorWASMIsReady){
      //Attach our camera, which should be loaded by now.
      const DEG_2_RAD = Math.PI / 180.0;
      self.camera = self.parentComponent.el.sceneEl.camera;
      self.previousCameraHeight = self.camera.position.y;
      //Pixels per radian at the CENTRE of the screen, which is where a perspective
      //projection is densest and therefore the rate an offscreen texture has to match
      //to survive the trip to the screen. The old form paired the operating system's
      //screen width with the camera's VERTICAL field of view, which overstated this by
      //roughly the aspect ratio and ignored the canvas size entirely -- a windowed page
      //on a 4K display was sized as though it filled the display.
      const drawingBufferSize = self.renderer.getDrawingBufferSize(new THREE.Vector2());
      const drawingBufferHeight = drawingBufferSize.y > 0 ? drawingBufferSize.y : screen.height;
      self.pixelsPerRadian = 0.5 * drawingBufferHeight / Math.tan(0.5 * self.camera.fov * DEG_2_RAD);

      //Determine the best texture size for our renderers.
      //
      //The sun and the moon are each drawn into an off screen square whose side
      //is FOUR times the body's own angular diameter. The extra room carries the
      //bloom and the ring of sky that fades the quad into the background, and it
      //means the body itself only ever occupies the middle quarter of the
      //texture. A one texel per pixel target therefore needs FOUR times the
      //body's on screen size, not the body's size.
      //
      //Then supersample. The quad is rotated by the parallactic angle and lands on
      //the screen at an arbitrary sub pixel offset, so a texture built at exactly
      //the screen's rate still loses a good part of an edge to the resample -- and
      //the limb of the moon is one long edge. Two texels per pixel gives the
      //trilinear filter something to average, which is what keeps the limb clean
      //rather than merely dense. The old sizing got roughly this much by accident,
      //through the aspect ratio error above; it is deliberate now.
      //
      //Round UP to a power of two: rounding to the nearest one can halve the
      //resolution, this number is a quality floor rather than an estimate, and the
      //mip chain the supersampling relies on wants clean halvings. The floors are
      //the sizes these renderers used when they were hardcoded, so a default sky
      //never comes out coarser than it did. The cap is where the source art runs
      //out -- the lunar maps are 512x512 across the disk and the disk covers a
      //quarter of the texture, so past 2048 we would only be magnifying texels we
      //already have.
      const QUAD_WIDTHS_PER_BODY_DIAMETER = 4.0;
      const TEXELS_PER_SCREEN_PIXEL = 2.0;
      const textureSizeForQuad = function(bodyAngularDiameterInRadians, minimumSize, maximumSize){
        const texelsAcrossQuad = self.pixelsPerRadian * bodyAngularDiameterInRadians * QUAD_WIDTHS_PER_BODY_DIAMETER * TEXELS_PER_SCREEN_PIXEL;
        const ceiling = texelsAcrossQuad <= 1.0 ? 1 : (1 << (32 - Math.clz32(Math.ceil(texelsAcrossQuad) - 1)));
        return Math.min(Math.max(ceiling, minimumSize), maximumSize);
      };

      const sunAngularDiameterInRadians = self.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD;
      self.sunRendererSize = textureSizeForQuad(sunAngularDiameterInRadians, 256, 2048);

      const moonAngularDiameterInRadians = self.assetManager.data.skyAtmosphericParameters.moonAngularDiameter * DEG_2_RAD;
      self.moonRendererSize = textureSizeForQuad(moonAngularDiameterInRadians, 512, 2048);

      //The cloud map is a stereographic projection of the sky from the nadir (see
      //cloud-march.glsl), so its density in texels per radian is N / (2 K) at the
      //horizon and half that at the zenith. At CLOUD_MAP_TEXELS_PER_PIXEL = 1 the
      //horizon lands at one texel per screen pixel and the zenith at half that.
      //
      //This is THE sharpness-for-speed knob. The ray march runs at half the map's
      //size on each axis, so its cost goes with the square of this value. At 1.0 the
      //march is a quarter of the screen's resolution at the horizon, and the 100 to
      //250m lobes on a cloud 15km away fell under two march texels and blurred
      //away. 1.5 costs 2.25x the march time (measured: the clouds went from 0.75x
      //to 1.35x the cost of the old recipe at 1.0) for lobes that stay crisp. The
      //cap is a memory budget: two half float targets at 1536 are ~38MB, and a
      //headset's pixels per radian would otherwise ask for more. Raise both together.
      //
      //<sky-cloud-resolution> multiplies both: past the cap a finer map would be no
      //finer at all. 4096 is a hard ceiling, ~270MB of targets.
      const cloudResolution = self.assetManager.data.skyCloud.resolution;
      const CLOUD_MAP_TEXELS_PER_PIXEL = 1.5 * cloudResolution;
      const CLOUD_MAP_K = Math.tan(0.5 * 94.0 * DEG_2_RAD);
      const CLOUD_MAP_MIN_SIZE = 768;
      const CLOUD_MAP_MAX_SIZE = Math.min(Math.ceil(1536 * Math.max(cloudResolution, 1.0) / 64.0) * 64, 4096);
      const cloudMapTexels = 2.0 * CLOUD_MAP_K * self.pixelsPerRadian * CLOUD_MAP_TEXELS_PER_PIXEL;
      self.cloudMapSize = Math.min(Math.max(Math.ceil(cloudMapTexels / 64.0) * 64, CLOUD_MAP_MIN_SIZE), CLOUD_MAP_MAX_SIZE);

      //Prepare all of our renderers to display stuff
      self.speed = self.assetManager.data.skyTimeData.speed;
      self.renderers.fogRenderer = new StarrySky.Renderers.FogRenderer(self);
      if(self.assetManager.data.skyCloud.cloudsEnabled){
        self.renderers.cloudRenderer = new StarrySky.Renderers.CloudRenderer(self);
      }
      if(self.assetManager.data.skyAurora.auroraEnabled){
        self.renderers.auroraRenderer = new StarrySky.Renderers.AuroraRenderer(self);
      }
      //After the clouds, whose ground shadow it publishes to the rest of the scene.
      self.renderers.worldLightingRenderer = new StarrySky.Renderers.WorldLightingRenderer(self);
      self.renderers.atmosphereRenderer = new StarrySky.Renderers.AtmosphereRenderer(self);
      self.renderers.sunRenderer = new StarrySky.Renderers.SunRenderer(self);
      self.renderers.moonRenderer = new StarrySky.Renderers.MoonRenderer(self);
      self.renderers.meteringSurveyRenderer = new StarrySky.Renderers.MeteringSurveyRenderer(self);
      //Only the WebGPU build draws meteors.
      if(StarrySky.Renderers.MeteorRenderer && self.assetManager.data.skyMeteors){
        self.renderers.meteorRenderer = new StarrySky.Renderers.MeteorRenderer(self);
      }
      //Nor does the WebGL2 build draw rain.
      if(StarrySky.Renderers.PrecipitationRenderer && self.renderers.cloudRenderer){
        self.renderers.precipitationRenderer = new StarrySky.Renderers.PrecipitationRenderer(self);
        self.renderers.fallingRenderer = new StarrySky.Renderers.FallingRenderer(self);
        self.renderers.lightningRenderer = new StarrySky.Renderers.LightningRenderer(self);
      }

      //Now set up our auto-exposure system
      self.initializeAutoExposure();
    }
  }

  //WebGL2 only guarantees MAX_TEXTURE_IMAGE_UNITS >= 16, and a program that wants more
  //than a device offers does not link -- silently, with no degraded path. Our moon pass
  //used to ask for nineteen. Counting the samplers three actually linked, rather than the
  //ones our GLSL declares, is the only honest measurement, because the pass shaders are
  //specialized by feature flags and by which branch of the uber-shader they compiled.
  this.auditTextureUnitBudget = function(){
    const renderer = self.renderer;
    //The WebGPU renderer has no GL program to count.
    if(renderer.isWebGPURenderer){
      return null;
    }
    const gl = renderer.getContext();
    const textureUnitLimit = gl.getParameter(gl.MAX_TEXTURE_IMAGE_UNITS);

    const samplerTypes = [gl.SAMPLER_2D, gl.SAMPLER_CUBE, gl.SAMPLER_3D, gl.SAMPLER_2D_ARRAY,
      gl.SAMPLER_2D_SHADOW, gl.SAMPLER_2D_ARRAY_SHADOW, gl.SAMPLER_CUBE_SHADOW,
      gl.INT_SAMPLER_2D, gl.INT_SAMPLER_3D, gl.INT_SAMPLER_CUBE, gl.INT_SAMPLER_2D_ARRAY,
      gl.UNSIGNED_INT_SAMPLER_2D, gl.UNSIGNED_INT_SAMPLER_3D, gl.UNSIGNED_INT_SAMPLER_CUBE,
      gl.UNSIGNED_INT_SAMPLER_2D_ARRAY];

    const countSamplers = function(program){
      let samplerCount = 0;
      const numberOfUniforms = gl.getProgramParameter(program, gl.ACTIVE_UNIFORMS);
      for(let i = 0; i < numberOfUniforms; ++i){
        const uniformInfo = gl.getActiveUniform(program, i);
        if(uniformInfo !== null && samplerTypes.indexOf(uniformInfo.type) !== -1){
          //An array of samplers occupies one unit per element.
          samplerCount += uniformInfo.size;
        }
      }
      return samplerCount;
    };

    const report = [];
    let worstCount = 0;
    const programs = renderer.info.programs;
    for(let i = 0, numberOfPrograms = programs.length; i < numberOfPrograms; ++i){
      const programInfo = programs[i];
      if(programInfo.program === undefined || programInfo.program === null){
        continue;
      }
      const samplerCount = countSamplers(programInfo.program);
      worstCount = Math.max(worstCount, samplerCount);
      report.push({program: programInfo.name, samplers: samplerCount});
    }

    report.sort(function(a, b){return b.samplers - a.samplers;});
    self.textureUnitAudit = {limit: textureUnitLimit, worstCount: worstCount, programs: report};

    if(worstCount > textureUnitLimit){
      console.error(`A-Starry-Sky: a shader program needs ${worstCount} texture units but this device only offers ${textureUnitLimit}. It will not link, and the sky will not draw.`, report);
    }

    return self.textureUnitAudit;
  };

  this.updateFinalSkyState = function(lsrt_0, lsrt_f){
    //The final state buffer is TRANSFERRED to the worker below and only comes back with its answer
    //(EVENT_RETURN_LATEST_SKY_STATE). Until then it is detached (byteLength 0). A long frame (a page
    //compiling shaders, a tab coming back) moves interpolationT by timeDelta * speed, which can pass the
    //next deadline before the worker has replied: reading the detached buffer then threw
    //"attempting to access detached ArrayBuffer" on every tick. Hold the current state instead; the
    //tick asks again next frame and the update lands as soon as the buffer is home.
    if(!self.transferableFinalStateBuffer || self.transferableFinalStateBuffer.byteLength === 0){
      return;
    }
    //Update the Module Heap and final LSRT
    const intitialLSRT = self.finalLSRT;

    //let strtingPtr2 = self.astroPositions_f_ptr;
    let insertIndex = self.astroPositions_0_ptr / BYTES_PER_32_BIT_FLOAT;
    let copyFromIndex = self.astroPositions_f_ptr / BYTES_PER_32_BIT_FLOAT;
    let copyEndIndex = copyFromIndex + NUMBER_OF_ROTATIONAL_TRANSFORMATIONS;
    Module.HEAPF32.copyWithin(insertIndex, copyFromIndex, copyEndIndex);
    insertIndex = self.astronomicalLinearValues_0_ptr / BYTES_PER_32_BIT_FLOAT;
    copyFromIndex = self.astronomicalLinearValues_f_ptr / BYTES_PER_32_BIT_FLOAT;
    copyEndIndex = copyFromIndex + NUMBER_OF_LINEAR_INTERPOLATIONS;
    Module.HEAPF32.copyWithin(insertIndex, copyFromIndex, copyEndIndex);
    self.finalLSRT = self.finalStateFloat32Array[14];
    Module.HEAPF32.set(self.finalStateFloat32Array.slice(0, NUMBER_OF_ROTATIONAL_TRANSFORMATIONS), self.astroPositions_f_ptr / BYTES_PER_32_BIT_FLOAT);
    Module.HEAPF32.set(self.finalStateFloat32Array.slice(LINEAR_ARRAY_START, LINEAR_ARRAY_END), self.astronomicalLinearValues_f_ptr / BYTES_PER_32_BIT_FLOAT);

    //Set initial values to final values in module and update our final values to the values
    //returned from our worker.
    Module._updateFinalAstronomicalValues(self.astroPositions_f_ptr, self.astronomicalLinearValues_f_ptr);
    //The new stretch starts where the last one was due to end, not at this frame, which is already a little
    //past it: starting here held the whole sky still for a frame. Only a long gap starts over from now.
    const overshoot = self.interpolationT - self.finalAstronomicalT;
    self.initialAstronomicalT = overshoot < TWENTY_MINUTES ? self.finalAstronomicalT : self.interpolationT;
    self.finalAstronomicalT = self.initialAstronomicalT + TWENTY_MINUTES;
    Module._updateAstronomicalTimeData(0.0, TWENTY_MINUTES, intitialLSRT, self.finalLSRT);

    //Return the final state back to the worker thread so it can determine the state five minutes from now
    self.webAssemblyWorker.postMessage({
      eventType: self.EVENT_UPDATE_LATEST_SKY_STATE,
      transferableFinalStateBuffer: self.transferableFinalStateBuffer
    }, [self.transferableFinalStateBuffer]);
  }

  //Public API for external consumers (e.g. a-water) to access atmospheric LUT textures
  //and sky state for atmospheric perspective rendering.
  this.getAtmosphericLUTs = function(){
    if(!self.atmosphereLUTLibrary || !self.skyState){
      return null;
    }
    return {
      transmittance: self.atmosphereLUTLibrary.transmittance,
      mieInscatteringSum: self.atmosphereLUTLibrary.mieScatteringSum,
      rayleighInscatteringSum: self.atmosphereLUTLibrary.rayleighScatteringSum,
      atmosphereFunctionsString: self.atmosphereLUTLibrary.atmosphereFunctionsString,
      skyState: self.skyState,
      atmosphericParameters: self.assetManager.data.skyAtmosphericParameters,
      blueNoiseTexture: self.assetManager.images.blueNoiseImages[self.randomBlueNoiseTexture]
    };
  };

  //Public API for the world beneath the sky (a-faraway-land, a-water): the clouds'
  //shadow on the ground, as shared uniforms and a GLSL chunk. See
  //WorldLightingRenderer.js for the contract.
  this.getWorldLighting = function(){
    const worldLightingRenderer = self.renderers.worldLightingRenderer;
    return worldLightingRenderer ? worldLightingRenderer.worldLighting : null;
  };

  this.i = 0;

  this.globalCameraPosition = new THREE.Vector3();
  this.tick = function(time, timeDelta){
    if(parentComponent.initialized){
      const timeDeltaInSeconds = timeDelta * 0.001;
      self.exposureT += timeDeltaInSeconds;
      self.time = time * 0.001;
      self.interpolationT += timeDeltaInSeconds * self.speed;

      //Refresh WASM heap views if memory grew (e.g. due to Module._malloc growing the heap)
      if(self.rotatedAstroPositions && Module.HEAPF32.buffer !== self.rotatedAstroPositions.buffer){
        self.rotatedAstroPositions = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroPositions_ptr, NUMBER_OF_ROTATION_OUTPUT_VALUES);
        self.astronomicalLinearValues = new Float32Array(Module.HEAPF32.buffer, self.astronomicalLinearValues_ptr, NUMBER_OF_LINEAR_INTERPOLATIONS);
        self.rotatedAstroDependentValues = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroDepedentValues_ptr, NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES);
        if(self.lightingColorValues) self.lightingColorValues = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_ptr, NUMBER_OF_LIGHTING_OUT_VALUES);
        if(self.lightingColorValuesf) self.lightingColorValuesf = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_f_ptr, NUMBER_OF_LIGHTING_COLOR_CHANNELS);
      }

      //Update our sky state
      self.skyState.LSRT = Module._tick_astronomicalInterpolations(self.interpolationT - self.initialAstronomicalT);

      //Get our camera position
      if(self.camera !== self.parentComponent.el.sceneEl.camera){
        //Attach the scene camera if it does not exist yet
        self.camera = self.parentComponent.el.sceneEl.camera;
      }
      const sceneCamera = self.camera;
      sceneCamera.getWorldPosition(self.globalCameraPosition);

      //Update our astronomical positions
      self.skyState.sun.position.fromArray(self.rotatedAstroPositions, 0);
      let sp = self.skyState.sun.position;
      self.skyState.sun.quadOffset.set(-sp.z, sp.y, -sp.x).normalize().multiplyScalar(RADIUS_OF_SKY);
      self.skyState.moon.position.fromArray(self.rotatedAstroPositions, 3);
      let mp = self.skyState.moon.position;
      self.skyState.moon.quadOffset.set(-mp.z, mp.y, -mp.x).normalize().multiplyScalar(RADIUS_OF_SKY);
      self.skyState.moon.parallacticAngle = self.rotatedAstroDependentValues[2] - PI_OVER_TWO;
      self.skyState.mercury.position.fromArray(self.rotatedAstroPositions, 6);
      self.skyState.venus.position.fromArray(self.rotatedAstroPositions, 9);
      self.skyState.mars.position.fromArray(self.rotatedAstroPositions, 12);
      self.skyState.jupiter.position.fromArray(self.rotatedAstroPositions, 15);
      self.skyState.saturn.position.fromArray(self.rotatedAstroPositions, 18);

      //Update our linear values
      const SUN_IRRADIANCE_W_PER_M2 = 1367.0;
      self.skyState.sun.luminosity = 100000.0 * self.astronomicalLinearValues[0] / SUN_IRRADIANCE_W_PER_M2;
      self.skyState.sun.intensity = 10.0 * self.astronomicalLinearValues[0] / SUN_IRRADIANCE_W_PER_M2;
      self.skyState.sun.horizonFade = self.rotatedAstroDependentValues[0];
      self.skyState.sun.scale = self.astronomicalLinearValues[1];
      self.skyState.moon.luminosity = 200.0 * self.astronomicalLinearValues[2];
      self.skyState.moon.intensity = 500.0 * self.astronomicalLinearValues[2];
      self.skyState.moon.horizonFade = self.rotatedAstroDependentValues[1];
      self.skyState.moon.scale = self.astronomicalLinearValues[3];
      self.skyState.moon.earthshineIntensity = self.astronomicalLinearValues[5];
      self.skyState.mercury.intensity = self.astronomicalLinearValues[6];
      self.skyState.venus.intensity = self.astronomicalLinearValues[7];
      self.skyState.mars.intensity = self.astronomicalLinearValues[8];
      self.skyState.jupiter.intensity = self.astronomicalLinearValues[9];
      self.skyState.saturn.intensity = self.astronomicalLinearValues[10];

      //Check if we need to update our final state again
      if(self.interpolationT >= self.finalAstronomicalT){
        self.updateFinalSkyState(self.skyState.LSRT, self.finalStateFloat32Array[14]);
      }

      //Interpolate our log average of the sky intensity
      Module._tick_lightingInterpolations(self.time);
      self.interpolatedSkyIntensityMagnitude = self.lightingColorValues[28];
      self.exposureVariables.starsExposure = Math.min(6.8 - self.interpolatedSkyIntensityMagnitude, 3.7);

      //Update values associated with lunar eclipses
      self.skyState.moon.distanceToEarthsShadowSquared = self.rotatedAstroDependentValues[START_OF_LUNAR_ECLIPSE_INDEX];
      self.skyState.moon.oneOverNormalizedLunarDiameter = self.rotatedAstroDependentValues[START_OF_LUNAR_ECLIPSE_INDEX + 1];
      self.skyState.moon.earthsShadowPosition.fromArray(self.rotatedAstroDependentValues, START_OF_LUNAR_ECLIPSE_INDEX + 2);
      self.skyState.moon.lightingModifier.fromArray(self.rotatedAstroDependentValues, START_OF_LUNAR_ECLIPSE_INDEX + 5);

      //Override the WASM-supplied lightingModifier with the moon's integrated
      //LuT reflectance across the moon disk. We sample the Eclipse-Shadow LuT
      //at the moon's center plus a ring of points at the physical moon radius
      //and average in linear space. The integrated value represents the total
      //flux reflected by the moon (which is what drives scene lighting and
      //the atmospheric halo), and crucially it transitions smoothly through
      //an eclipse: at penumbra ingress only a sliver of the moon is dim, so
      //the average barely drops; at the umbra-edge crossing the average
      //slides gradually rather than jumping at the moon-center threshold.
      //
      //Sampling only at moon center gave "lights go dark almost instantly"
      //the moment moon-center crossed the umbra boundary, even though most
      //of the moon was still in penumbra and reflecting a lot of light.
      //
      //Shadow zone is the PHYSICAL Earth-Moon umbra+penumbra (~1.22 deg
      //radius from antisolar): phi_sun + phi_earth as seen from the moon.
      //Do NOT scale this by the project's cinematic moonAngularDiameter
      //(default 3.15 deg vs the physical ~0.5 deg) -- that would bloat the
      //shadow zone to ~7.4 deg and tint the moon halo every full-moon night.
      //AtmosphereRenderer's moonLightColor uniform aliases skyState.moon.lightingModifier,
      //so this override also tints atmospheric scattering during the eclipse.
      if(self.assetManager && self.assetManager.sampleEclipseShadowLUT){
        const mp = self.skyState.moon.position;
        const sp = self.skyState.sun.position;
        // antisolar = -sun_position
        const ax = -sp.x, ay = -sp.y, az = -sp.z;
        const U_SHADOW_LUNAR = 0.2193;
        const ECLIPSE_SHADOW_RADIUS_RAD = 0.02123;
        const PHYSICAL_MOON_RADIUS_RAD = 0.00452;

        // Build a tangent basis around the moon position to lay sample
        // points on the physical moon disk. Pick an arbitrary perpendicular
        // (use world up as a seed, fall back to world right if degenerate).
        let tx = 0, ty = 1, tz = 0;
        let dotMoonUp = mp.x * tx + mp.y * ty + mp.z * tz;
        if(Math.abs(dotMoonUp) > 0.999){ tx = 1; ty = 0; tz = 0; dotMoonUp = mp.x; }
        // tangent1 = normalize(up - mp * dot(mp, up))
        let t1x = tx - mp.x * dotMoonUp;
        let t1y = ty - mp.y * dotMoonUp;
        let t1z = tz - mp.z * dotMoonUp;
        const t1len = Math.sqrt(t1x*t1x + t1y*t1y + t1z*t1z) || 1.0;
        t1x /= t1len; t1y /= t1len; t1z /= t1len;
        // tangent2 = cross(mp, tangent1)
        const t2x = mp.y * t1z - mp.z * t1y;
        const t2y = mp.z * t1x - mp.x * t1z;
        const t2z = mp.x * t1y - mp.y * t1x;

        // Sample positions: moon center (weight 1) + 8 ring points (weight 0.5
        // each) at the physical moon radius. The ring is randomly rotated and
        // its radius randomly jittered EACH FRAME, so over the temporal EMA
        // window below we get ~16 frames worth of distinct sample positions
        // (~144 effective samples) for the price of 9 LuT lookups per frame.
        // The temporal EMA smooths frame-to-frame variance from the random
        // jitter; jitter coverage gives variance reduction the EMA can latch
        // onto.
        const SAMPLE_COUNT = 9;
        const ringRotation = Math.random() * (2.0 * Math.PI);
        const ringRadiusScale = 0.7 + 0.3 * Math.random();
        const ringR = PHYSICAL_MOON_RADIUS_RAD * ringRadiusScale;
        let sumR = 0, sumG = 0, sumB = 0, sumW = 0;
        let i;
        // Center sample
        {
          const cosD = Math.max(-1.0, Math.min(1.0, mp.x*ax + mp.y*ay + mp.z*az));
          const d = Math.acos(cosD);
          const v = Math.min(1.0, d / ECLIPSE_SHADOW_RADIUS_RAD);
          const lut = self.assetManager.sampleEclipseShadowLUT(U_SHADOW_LUNAR, v);
          if(lut){
            sumR += lut[0]; sumG += lut[1]; sumB += lut[2]; sumW += 1.0;
          }
        }
        for(i = 0; i < 8; i++){
          const angle = ringRotation + i * (Math.PI / 4.0);
          const ox = Math.cos(angle) * ringR;
          const oy = Math.sin(angle) * ringR;
          // sample position in 3D = mp + ox*t1 + oy*t2, then normalize
          let sx = mp.x + ox * t1x + oy * t2x;
          let sy = mp.y + ox * t1y + oy * t2y;
          let sz = mp.z + ox * t1z + oy * t2z;
          const slen = Math.sqrt(sx*sx + sy*sy + sz*sz) || 1.0;
          sx /= slen; sy /= slen; sz /= slen;
          const cosD = Math.max(-1.0, Math.min(1.0, sx*ax + sy*ay + sz*az));
          const d = Math.acos(cosD);
          const v = Math.min(1.0, d / ECLIPSE_SHADOW_RADIUS_RAD);
          const lut = self.assetManager.sampleEclipseShadowLUT(U_SHADOW_LUNAR, v);
          if(lut){
            sumR += lut[0] * 0.5; sumG += lut[1] * 0.5; sumB += lut[2] * 0.5;
            sumW += 0.5;
          }
        }
        if(sumW > 0){
          const frameR = sumR / sumW;
          const frameG = sumG / sumW;
          const frameB = sumB / sumW;
          // Exponential moving average: each new frame contributes ALPHA
          // weight, old EMA value contributes (1 - ALPHA). ALPHA = 1/16
          // gives a ~16-frame effective window (~0.27s real-time at 60fps);
          // older samples decay smoothly to zero weight. On the first tick
          // there's no history yet, so we seed directly to skip the warm-up
          // ramp and avoid a visible "fade-in" on page load.
          const ALPHA = 1.0 / 16.0;
          if(self._eclipseLutEmaInit){
            self._eclipseLutEmaR = self._eclipseLutEmaR * (1.0 - ALPHA) + frameR * ALPHA;
            self._eclipseLutEmaG = self._eclipseLutEmaG * (1.0 - ALPHA) + frameG * ALPHA;
            self._eclipseLutEmaB = self._eclipseLutEmaB * (1.0 - ALPHA) + frameB * ALPHA;
          } else {
            self._eclipseLutEmaR = frameR;
            self._eclipseLutEmaG = frameG;
            self._eclipseLutEmaB = frameB;
            self._eclipseLutEmaInit = true;
          }
          self.skyState.moon.lightingModifier.x = self._eclipseLutEmaR;
          self.skyState.moon.lightingModifier.y = self._eclipseLutEmaG;
          self.skyState.moon.lightingModifier.z = self._eclipseLutEmaB;
        }

        //Solar eclipse: sample the SAME LuT at u = phi_sun / (phi_sun + phi_moon)
        //(physical, ~0.507 for Earth-Moon-Sun -- sun and moon appear nearly
        //the same size from an Earth observer). delta is the angle between
        //the sun and moon as seen from the observer (NOT negated, unlike the
        //lunar case which uses anti-solar). For an Earth-surface observer the
        //moon disk is small enough that a single LuT sample at the moon's
        //center suffices -- no temporal jitter needed.
        const SOLAR_U_SHADOW = 0.507;
        const SOLAR_SHADOW_RADIUS_RAD = 0.00917; // phi_sun + phi_moon physical
        const sx2 = sp.x, sy2 = sp.y, sz2 = sp.z;
        const cosDeltaS = Math.max(-1.0, Math.min(1.0, mp.x*sx2 + mp.y*sy2 + mp.z*sz2));
        const deltaS = Math.acos(cosDeltaS);
        const vS = Math.min(1.0, deltaS / SOLAR_SHADOW_RADIUS_RAD);
        const lutS = self.assetManager.sampleEclipseShadowLUT(SOLAR_U_SHADOW, vS);
        if(lutS){
          self.skyState.sun.lightingModifier.x = lutS[0];
          self.skyState.sun.lightingModifier.y = lutS[1];
          self.skyState.sun.lightingModifier.z = lutS[2];
        }
      }

      //Tick our light positions before we might just use them to set up the next interpolation
      self.lightingManager.tick(self.lightingColorValues);

      //Update our random blue noise texture
      self.randomBlueNoiseTexture = Math.floor(Math.random() * 4.9999);

      //Check if we need to update our auto-exposure final state again.
      //Skipped when the ambient LUT is driving the lighting - the metering survey
      //+ worker round-trip is what we're replacing, and its output (lightingState[])
      //goes unread in that path. Toggling lightingManager.useAmbientLUT to false at
      //runtime is supported only as a fallback at page load; running this block
      //while the LUT path is active would just burn cycles.
      if(!self.lightingManager.useAmbientLUT && self.exposureT >= HALF_A_SECOND && self.transferableSkyFinalLightingBuffer.byteLength !== 0){
        self.exposureT = 0.0;
        //Our colors are normalized and the brightnesses pulled out of them
        //so we need to inject those values back in before updating all of our colors again
        Module._denormalizeSkyIntensity0();
        Module.HEAPF32.set(self.lightingColorValues.slice(0, NUMBER_OF_LIGHTING_COLOR_CHANNELS), self.lightingColorValues_0_ptr / BYTES_PER_32_BIT_FLOAT);
        Module.HEAPF32.set(self.lightingColorArrayf.slice(0, NUMBER_OF_LIGHTING_COLOR_CHANNELS), self.lightingColorValues_f_ptr / BYTES_PER_32_BIT_FLOAT);

        //While we are still on this thread, we need to copy the previous look up vector before it
        //gets changed below, as the upcoming methods invoke async
        this.clonedPreviousCameraLookAtVector.copy(this.previousCameraLookAtVector);
        this.clonedPreviousCameraLookAtVector.normalize();

        //We should also save the last position for the sun to determine if the dominant light is the sun or not
        const sunRadiusf = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.skyState.sun.scale);
        self.dominantLightIsSun0 = true;
        let dominantLightY0 = sp.y;
        if(self.skyState.sun.position.y < -sunRadiusf){
          self.dominantLightIsSun0 = false;
          dominantLightY0 = mp.y;
        }
        self.dominantLightY0 = dominantLightY0;

        //Is this what they mean by dependency injection overload?
        //void updateLightingValues(float skyIntensity0, float skyIntensityf, bool dominantLightIsSun0,
        //bool dominantLightIsSunf, float dominantLightY0, float dominantLightf, float dominantLightIntensity0,
        //float dominantLightIntensityf, float* lightColors0, float* lightColorsf, float t_0, float t_f);
        Module._updateLightingValues(self.interpolatedSkyIntensityMagnitude, self.exposureVariables.exposureCoefficientf,
          self.dominantLightIsSun0, self.dominantLightIsSunf,
          self.dominantLightY0, self.dominantLightYf,
          self.lightingColorValues_ptr, self.lightingColorValues_f_ptr,
          self.time, self.time + HALF_A_SECOND);

        self.updateAutoExposure(timeDeltaInSeconds);

        //Set our previous lookup target
        const cameraLookAtTarget = new THREE.Vector3(self.camera.matrix.elements[8], self.camera.matrix.elements[9], self.camera.matrix.elements[10]);
        self.previousCameraLookAtVector.x = cameraLookAtTarget.x;
        self.previousCameraLookAtVector.y = cameraLookAtTarget.y;
        self.previousCameraLookAtVector.z = cameraLookAtTarget.z;
        this.previousCameraHeight = self.camera.position.y;
      }
    }
  }

  //Prepare our WASM Modules
  this.webAssemblyWorker = new Worker(webWorkerURI);
  this.webAssemblyWorker.addEventListener('message', function(e){
    let postObject = e.data;
    if(postObject.eventType === self.EVENT_RETURN_LATEST_SKY_STATE){
      //Attach our 32 bit float array buffers back to this thread again
      self.transferableFinalStateBuffer = postObject.transferableFinalStateBuffer;
      self.finalStateFloat32Array = new Float32Array(self.transferableFinalStateBuffer);
    }
    else if(postObject.eventType === self.EVENT_INITIALIZATION_SKY_STATE_RESPONSE){
      //Attach our 32 bit float array buffers back to this thread again
      transferableInitialStateBuffer = postObject.transferableInitialStateBuffer;
      self.transferableFinalStateBuffer = postObject.transferableFinalStateBuffer;
      self.finalStateFloat32Array = new Float32Array(self.transferableFinalStateBuffer);
      let initialStateFloat32Array = new Float32Array(transferableInitialStateBuffer);

      //Prepare the heap memory for our interpolation engine
      self.astroPositions_0_ptr = Module._malloc(NUMBER_OF_ROTATIONAL_TRANSFORMATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(initialStateFloat32Array.slice(0, NUMBER_OF_ROTATIONAL_TRANSFORMATIONS), self.astroPositions_0_ptr / BYTES_PER_32_BIT_FLOAT);
      self.astroPositions_f_ptr = Module._malloc(NUMBER_OF_ROTATIONAL_TRANSFORMATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(self.finalStateFloat32Array.slice(0, NUMBER_OF_ROTATIONAL_TRANSFORMATIONS), self.astroPositions_f_ptr / BYTES_PER_32_BIT_FLOAT);
      self.rotatedAstroPositions_ptr = Module._malloc(NUMBER_OF_ROTATION_OUTPUT_VALUES * BYTES_PER_32_BIT_FLOAT);
      self.rotatedAstroDepedentValues_ptr = Module._malloc(NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES * BYTES_PER_32_BIT_FLOAT);

      self.astronomicalLinearValues_0_ptr = Module._malloc(NUMBER_OF_LINEAR_INTERPOLATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(initialStateFloat32Array.slice(LINEAR_ARRAY_START, LINEAR_ARRAY_END), self.astronomicalLinearValues_0_ptr / BYTES_PER_32_BIT_FLOAT);
      self.astronomicalLinearValues_f_ptr = Module._malloc(NUMBER_OF_LINEAR_INTERPOLATIONS * BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(self.finalStateFloat32Array.slice(LINEAR_ARRAY_START, LINEAR_ARRAY_END), self.astronomicalLinearValues_f_ptr / BYTES_PER_32_BIT_FLOAT);
      self.astronomicalLinearValues_ptr = Module._malloc(NUMBER_OF_LINEAR_INTERPOLATIONS * BYTES_PER_32_BIT_FLOAT);

      //Setting this buffer is deffered until our lighting worker is complete
      self.lightingColorValues_0_ptr = Module._malloc(NUMBER_OF_LIGHTING_COLOR_CHANNELS * BYTES_PER_32_BIT_FLOAT);
      self.lightingColorValues_f_ptr = Module._malloc(NUMBER_OF_LIGHTING_COLOR_CHANNELS * BYTES_PER_32_BIT_FLOAT);
      self.lightingColorValues_ptr = Module._malloc(NUMBER_OF_LIGHTING_OUT_VALUES * BYTES_PER_32_BIT_FLOAT);

      //Attach references to our interpolated values
      self.rotatedAstroPositions = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroPositions_ptr, NUMBER_OF_ROTATION_OUTPUT_VALUES);
      self.astronomicalLinearValues = new Float32Array(Module.HEAPF32.buffer, self.astronomicalLinearValues_ptr, NUMBER_OF_LINEAR_INTERPOLATIONS);
      self.rotatedAstroDependentValues = new Float32Array(Module.HEAPF32.buffer, self.rotatedAstroDepedentValues_ptr, NUMBER_OF_ROTATIONALLY_DEPENDENT_OUTPUT_VALUES);

      //Run our sky interpolator to determine our azimuth, altitude and other variables
      let latitude = self.assetManager.data.skyLocationData.latitude;
      const twiceTheSinOfSolarRadius = 2.0 * Math.sin(self.assetManager.data.skyAtmosphericParameters.sunAngularDiameter * DEG_2_RAD * 0.5);
      Module._setupInterpolators(latitude, twiceTheSinOfSolarRadius, self.sunRadius, self.moonRadius, self.distanceForSolarEclipse,
        self.astroPositions_0_ptr, self.rotatedAstroPositions_ptr, self.astronomicalLinearValues_0_ptr,
        self.astronomicalLinearValues_ptr, self.rotatedAstroDepedentValues_ptr);
      Module._updateFinalAstronomicalValues(self.astroPositions_f_ptr, self.astronomicalLinearValues_f_ptr);
      self.finalLSRT = self.finalStateFloat32Array[14];
      self.initialAstronomicalT = self.interpolationT;
      self.finalAstronomicalT = self.initialAstronomicalT + TWENTY_MINUTES;
      Module._updateAstronomicalTimeData(0.0, TWENTY_MINUTES, initialStateFloat32Array[14], self.finalLSRT);

      self.skyState = {
        sun: {
          position: new THREE.Vector3(),
          quadOffset: new THREE.Vector3(),
          lightingModifier: new THREE.Vector3(1, 1, 1)
        },
        moon: {
          position: new THREE.Vector3(),
          quadOffset: new THREE.Vector3(),
          distanceToEarthsShadowSquared: 0.0,
          oneOverNormalizedLunarDiameter: 0.0,
          earthsShadowPosition: new THREE.Vector3(),
          lightingModifier: new THREE.Vector3()
        },
        mercury: {
          position: new THREE.Vector3()
        },
        venus: {
          position: new THREE.Vector3()
        },
        mars: {
          position: new THREE.Vector3()
        },
        jupiter: {
          position: new THREE.Vector3()
        },
        saturn: {
          position: new THREE.Vector3()
        }
      };

      //Return the final state back to the worker thread so it can determine the state five minutes from now
      self.webAssemblyWorker.postMessage({
        eventType: self.EVENT_UPDATE_LATEST_SKY_STATE,
        transferableFinalStateBuffer: self.transferableFinalStateBuffer
      }, [self.transferableFinalStateBuffer]);

      //Proceed to renderer setup
      self.skyDirectorWASMIsReady = true;
      self.initializeRenderers();
    }
    else if(postObject.eventType === self.EVENT_INITIALIZATION_AUTOEXPOSURE_RESPONSE){
      //Hook up our intial color buffers that were created on the web worker
      const lightingColorArray0 = postObject.lightingColorArray0;
      self.lightingColorArrayf = postObject.lightingColorArrayf;

      //Set up our lighting color values for the first time
      Module.HEAPF32.set(lightingColorArray0, self.lightingColorValues_0_ptr / BYTES_PER_32_BIT_FLOAT);
      Module.HEAPF32.set(self.lightingColorArrayf, self.lightingColorValues_f_ptr / BYTES_PER_32_BIT_FLOAT);
      self.lightingColorValues = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_ptr, NUMBER_OF_LIGHTING_OUT_VALUES);

      //Hook up our output lighting value array so we can get back multiple values from interpolating our lighting
      Module._initializeLightingValues(self.lightingColorValues_ptr);
      Module._updateLightingValues(postObject.exposureCoefficient0,  postObject.exposureCoefficientf,
        self.dominantLightIsSun0, self.dominantLightIsSunf,
        postObject.dominantLightY0, postObject.dominantLightYf,
        self.lightingColorValues_0_ptr, self.lightingColorValues_f_ptr,
        self.time, self.time + HALF_A_SECOND);

      //Now re-attach our array for use in the renderer
      self.transferableSkyFinalLightingBuffer = postObject.meteringSurveyFloatArray.buffer;

      //Hook up our results to our interpolator for constant exposure variation
      self.exposureVariables.exposureCoefficient0 = postObject.exposureCoefficient0;
      self.exposureVariables.exposureCoefficientf = postObject.exposureCoefficientf;

      //Hook up lighting values for interpolation for our hemispherical, direct lighting and fog
      self.lightingManager = new StarrySky.LightingManager(self);

      //Pass the data back to the worker to get the next data set
      const deltaT = 1.0 / 60.0; //Presume 60 FPS on this first frame
      self.updateAutoExposure(deltaT);

      self.start();
    }
    else if(postObject.eventType === self.EVENT_RETURN_AUTOEXPOSURE){
      ///Hook up our intial color buffers that were created on the web worker
      self.lightingColorArrayf = postObject.lightingColorArrayf;
      self.lightingColorValuesf = new Float32Array(Module.HEAPF32.buffer, self.lightingColorValues_f_ptr, NUMBER_OF_LIGHTING_COLOR_CHANNELS);

      //Hook up our results to our interpolator for constant exposure variation
      self.exposureVariables.exposureCoefficientf = postObject.exposureCoefficientf;

      //Now re-attach our array for use in the renderer
      self.transferableSkyFinalLightingBuffer = postObject.meteringSurveyFloatArray.buffer;
    }

    return false;
  });

  //WebGPU can only read a target back asynchronously, so its survey renderer brings its own
  //readSurvey, which returns a promise. WebGL 2 reads it here and returns nothing.
  this.readMeteringSurvey = function(renderTarget, output){
    const surveyRenderer = self.renderers.meteringSurveyRenderer;
    if(surveyRenderer.readSurvey){
      return surveyRenderer.readSurvey(renderTarget, output);
    }
    const size = surveyRenderer.meteringSurveyTextureSize;
    self.renderer.readRenderTargetPixels(renderTarget, 0, 0, size, size, output);
  }

  this.initializeAutoExposure = async function(){
      const meteringTextureSize = self.renderers.meteringSurveyRenderer.meteringSurveyTextureSize;
      const numberOfPixelsInMeteringBuffer = meteringTextureSize * meteringTextureSize;
      const groundColorRef = self.assetManager.data.skyLighting.groundColor;
      const groundColorArray = new Float32Array(3);
      groundColorArray[0] = groundColorRef.red / 255.0;
      groundColorArray[1] = groundColorRef.green / 255.0;
      groundColorArray[2] = groundColorRef.blue / 255.0;

      //Get the initial position of our sun and moon
      //and pass them into our metering survey
      Module._setSunAndMoonTimeTo(0.0);
      self.exposureVariables.sunPosition.fromArray(self.rotatedAstroPositions.slice(0, 3));
      self.exposureVariables.moonPosition.fromArray(self.rotatedAstroPositions.slice(3, 6));
      const sunYPos0 = self.rotatedAstroPositions[1];
      const moonYPos0 = self.rotatedAstroPositions[4];
      const sunRadius0 = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.astronomicalLinearValues[1]);
      const moonRadius0 = Math.sin(self.renderers.moonRenderer.moonAngularRadiusInRadians * self.astronomicalLinearValues[3]);
      const sunIntensity0 = self.astronomicalLinearValues[0];
      const moonIntensity0 = self.astronomicalLinearValues[2];
      self.exposureVariables.sunHorizonFade = self.rotatedAstroDependentValues[0];
      self.exposureVariables.moonHorizonFade = self.rotatedAstroDependentValues[1];
      let skyRenderTarget = self.renderers.meteringSurveyRenderer.render(self.exposureVariables.sunPosition, self.exposureVariables.moonPosition, self.exposureVariables.sunHorizonFade, self.exposureVariables.moonHorizonFade);
      const transferableSkyIntialLightingBuffer = new ArrayBuffer(BYTES_PER_32_BIT_FLOAT * numberOfPixelsInMeteringBuffer * 4);
      const transferableIntialSkyLightingFloat32Array = new Float32Array(transferableSkyIntialLightingBuffer);
      let pendingRead = self.readMeteringSurvey(skyRenderTarget, transferableIntialSkyLightingFloat32Array);
      if(pendingRead){
        await pendingRead;
      }

      //Determine if our sun is the dominant light source when we start
      self.dominantLightIsSun0 = true;
      self.dominantLightY0 = sunYPos0;
      if(sunYPos0 < -sunRadius0){
        self.dominantLightIsSun0 = false;
        self.dominantLightY0 = moonYPos0;
      }

      //Get our position for the sun and moon 2 seconds from now
      Module._setSunAndMoonTimeTo(HALF_A_SECOND * self.speed);
      self.exposureVariables.sunPosition.fromArray(self.rotatedAstroPositions.slice(0, 3));
      self.exposureVariables.moonPosition.fromArray(self.rotatedAstroPositions.slice(3, 6));
      const sunYPosf = self.rotatedAstroPositions[1];
      const moonYPosf = self.rotatedAstroPositions[4];
      const sunRadiusf = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.astronomicalLinearValues[1]);
      const moonRadiusf = Math.sin(self.renderers.moonRenderer.moonAngularRadiusInRadians * self.astronomicalLinearValues[3]);
      const sunIntensityf = self.astronomicalLinearValues[0];
      const moonIntensityf = self.astronomicalLinearValues[2];
      self.exposureVariables.sunHorizonFade = self.rotatedAstroDependentValues[0];
      self.exposureVariables.moonHorizonFade = self.rotatedAstroDependentValues[1];
      skyRenderTarget = self.renderers.meteringSurveyRenderer.render(self.exposureVariables.sunPosition, self.exposureVariables.moonPosition, self.exposureVariables.sunHorizonFade, self.exposureVariables.moonHorizonFade);
      self.transferableSkyFinalLightingBuffer = new ArrayBuffer(BYTES_PER_32_BIT_FLOAT * numberOfPixelsInMeteringBuffer * 4);
      self.transferableSkyFinalLightingFloat32Array = new Float32Array(self.transferableSkyFinalLightingBuffer);
      pendingRead = self.readMeteringSurvey(skyRenderTarget, self.transferableSkyFinalLightingFloat32Array);
      if(pendingRead){
        await pendingRead;
      }

      //Get the look at target for our camera to see where we are looking
      const cameraLookAtTarget = new THREE.Vector3(self.camera.matrix.elements[8], self.camera.matrix.elements[9], self.camera.matrix.elements[10]);
      self.previousCameraHeight = self.camera.position.y;
      self.previousCameraLookAtVector.x = cameraLookAtTarget.x;
      self.previousCameraLookAtVector.y = cameraLookAtTarget.y;
      self.previousCameraLookAtVector.z = cameraLookAtTarget.z;

      //Determine if our sun is the dominant light source when we end this interpolation
      self.dominantLightIsSunf = true;
      self.dominantLightYf = sunYPosf;
      if(sunYPosf < -sunRadiusf){
        self.dominantLightIsSunf = false;
        self.dominantLightYf = moonYPosf;
      }

      //Pass this information to our web worker to get our exposure value
      self.webAssemblyWorker.postMessage({
        eventType: self.EVENT_INITIALIZE_AUTOEXPOSURE,
        heightOfCamera: self.previousCameraHeight,
        hmdViewX: self.previousCameraLookAtVector.x,
        hmdViewZ: self.previousCameraLookAtVector.z,
        sunYPosition0: sunYPos0,
        sunYPositionf: sunYPosf,
        sunRadius0: sunRadius0,
        sunRadiusf: sunRadiusf,
        sunIntensity0: sunIntensity0,
        sunIntensityf: sunIntensityf,
        moonYPosition0: moonYPos0,
        moonYPositionf: moonYPosf,
        moonRadius0: moonRadius0,
        moonRadiusf: moonRadiusf,
        moonIntensity0: moonIntensity0,
        moonIntensityf: moonIntensityf,
        transmittanceTextureSize: self.atmosphereLUTLibrary.transmittanceTextureSize,
        meteringSurveyTextureSize: self.renderers.meteringSurveyRenderer.meteringSurveyTextureSize,
        meteringSurveyFloatArray0: transferableIntialSkyLightingFloat32Array,
        meteringSurveyFloatArrayf: self.transferableSkyFinalLightingFloat32Array,
        transmittanceTextureLUT: self.atmosphereLUTLibrary.transferableTransmittanceFloat32Array,
        groundColor: groundColorArray
      }, [
        transferableSkyIntialLightingBuffer,
        self.transferableSkyFinalLightingBuffer,
        self.atmosphereLUTLibrary.transferrableTransmittanceBuffer,
        groundColorArray.buffer
      ]);
  }

  this.updateAutoExposure = async function(deltaT){

    Module._setSunAndMoonTimeTo(self.interpolationT - self.initialAstronomicalT + 2.0 * HALF_A_SECOND * self.speed);
    self.exposureVariables.sunPosition.fromArray(self.rotatedAstroPositions.slice(0, 3));
    self.exposureVariables.moonPosition.fromArray(self.rotatedAstroPositions.slice(3, 6));
    self.exposureVariables.sunHorizonFade = self.rotatedAstroDependentValues[0];
    self.exposureVariables.moonHorizonFade = self.rotatedAstroDependentValues[1];
    const sunYPosf = self.rotatedAstroPositions[1];
    const moonYPosf = self.rotatedAstroPositions[4];
    const sunRadiusf = Math.sin(self.renderers.sunRenderer.sunAngularRadiusInRadians * self.astronomicalLinearValues[1]);
    const moonRadiusf = Math.sin(self.renderers.moonRenderer.moonAngularRadiusInRadians * self.astronomicalLinearValues[3]);
    const sunIntensityf = self.astronomicalLinearValues[0];
    const moonIntensityf = self.astronomicalLinearValues[2];
    const renderTarget = self.renderers.meteringSurveyRenderer.render(self.exposureVariables.sunPosition, self.exposureVariables.moonPosition, self.exposureVariables.sunHorizonFade, self.exposureVariables.moonHorizonFade);
    self.transferableSkyFinalLightingFloat32Array = new Float32Array(self.transferableSkyFinalLightingBuffer);
    const pendingRead = self.readMeteringSurvey(renderTarget, self.transferableSkyFinalLightingFloat32Array);
    if(pendingRead){
      await pendingRead;
    }

    //Once we know what the final estimated position will be, we determine if the final dominant light will be the sun
    //or not
    self.dominantLightIsSunf = true;
    self.dominantLightYf = sunYPosf;
    if(sunYPosf < -sunRadiusf){
      self.dominantLightIsSunf = false;
      self.dominantLightYf = moonYPosf;
    }

    //Just use the current cameras position as an estimate for where the camera will be in 0.5 seconds
    self.camera.getWorldDirection( self.currentCameraLookAtTarget );

    //Pass this information to our web worker to get our exposure value
    //This is a dummy post for above
    self.webAssemblyWorker.postMessage({
      eventType: self.EVENT_UPDATE_AUTOEXPOSURE,
      sunYPositionf: sunYPosf,
      moonYPositionf: moonYPosf,
      sunRadiusf: sunRadiusf,
      moonRadiusf: moonRadiusf,
      sunIntensityf: sunIntensityf,
      moonIntensityf: moonIntensityf,
      heightOfCamera: 2.0 * self.camera.position.y - self.previousCameraHeight,
      hmdViewX: self.currentCameraLookAtTarget.x,
      hmdViewZ: self.currentCameraLookAtTarget.z,
      meteringSurveyFloatArrayf: self.transferableSkyFinalLightingFloat32Array
    }, [self.transferableSkyFinalLightingBuffer]);
  }

  this.renderers = {};

  this.start = function(){
    parentComponent.tick = function(time, timeDelta){
      //Run our interpolation engine
      self.tick(time, timeDelta);

      //Update all of our renderers. Clouds and aurora go first: every sky pass samples
      //their maps, and the sun and moon targets render inside their own ticks.
      if(self.renderers.cloudRenderer){
        self.renderers.cloudRenderer.tick(time);
      }
      self.renderers.worldLightingRenderer.tick();
      if(self.renderers.auroraRenderer){
        self.renderers.auroraRenderer.tick(time);
      }
      self.renderers.atmosphereRenderer.firstTick(time);
      self.renderers.sunRenderer.firstTick(time);
      self.renderers.moonRenderer.firstTick(time);
      if(self.renderers.meteorRenderer){
        self.renderers.meteorRenderer.tick(time);
      }
      if(self.renderers.precipitationRenderer){
        self.renderers.precipitationRenderer.tick(time);
        self.renderers.lightningRenderer.tick(time);
        self.renderers.fallingRenderer.tick(time);
      }

      self.setupNextTick();
    }
    parentComponent.initialized = true;
  }

  this.setupNextTick = function(){
    //Every pass has drawn once by now, so three has linked its programs and there is
    //something real to count.
    self.auditTextureUnitBudget();

    //Notify external consumers that atmospheric LUTs are ready
    document.dispatchEvent(new CustomEvent('starry-sky-atmosphere-ready', {
      detail: { skyDirector: self }
    }));

    parentComponent.tick = function(time, timeDelta){
      //Run our interpolation engine
      self.tick(time, timeDelta);

      //Update all of our renderers, clouds and aurora first (see start above)
      if(self.renderers.cloudRenderer){
        self.renderers.cloudRenderer.tick(time);
      }
      self.renderers.worldLightingRenderer.tick();
      if(self.renderers.auroraRenderer){
        self.renderers.auroraRenderer.tick(time);
      }
      self.renderers.atmosphereRenderer.tick(time);
      self.renderers.sunRenderer.tick(time);
      self.renderers.moonRenderer.tick(time);
      if(self.renderers.meteorRenderer){
        self.renderers.meteorRenderer.tick(time);
      }
      if(self.renderers.precipitationRenderer){
        self.renderers.precipitationRenderer.tick(time);
        self.renderers.lightningRenderer.tick(time);
        self.renderers.fallingRenderer.tick(time);
      }
      self.renderers.fogRenderer.tick();
    }
  }

  if(self.renderer.isWebGPURenderer){
    //Nothing can be computed or uploaded until the device has been handed out.
    const reportNoSky = function(message){
      console.error(message);
      window.dispatchEvent(new CustomEvent('starry-sky-webgpu-missing', {detail: message}));
    };
    self.renderer.init().then(function(){
      if(!self.renderer.backend.isWebGPUBackend){
        //three quietly falls back to WebGL2, which has none of the compute this sky runs on.
        reportNoSky('A-Starry-Sky: this browser gave no WebGPU device, so there is no sky. Reload to try again, or use the WebGL2 build.');
        return;
      }
      const start = function(){
        self.assetManager = new StarrySky.AssetManager(self);
      };
      if(StarrySky.webgpuLoaded){
        start();
        return;
      }
      //One file that fails to download is enough to keep src/webgpu/index.js from ever running.
      window.addEventListener('starry-sky-webgpu-loaded', start, {once: true});
      const checkLoaded = function(){
        if(!StarrySky.webgpuLoaded){
          reportNoSky('A-Starry-Sky: the WebGPU renderers did not load, so there is no sky yet. Reload to try again.');
        }
      };
      if(document.readyState === 'complete'){
        checkLoaded();
      }
      else{
        window.addEventListener('load', checkLoaded, {once: true});
      }
    });
  }
  else if(document.readyState === "complete" || document.readyState === "interactive"){
    self.assetManager = new StarrySky.AssetManager(self);
  }
  else{
    window.addEventListener('DOMContentLoaded', function(){
      self.assetManager = new StarrySky.AssetManager(self);
    });
  }

  //
  //These hooks are here as user functions because users may wish to
  //disable atmospheric perspective.
  //
  this.disableAtmosphericPerspective = function(){
    self.assetManager.data.atmosphericPerspectiveEnabled = false;
  }

  this.enableAtmosphericPerspective = function(){
    self.assetManager.data.atmosphericPerspectiveEnabled = true;
  }

  function onRuntimeInitialized() {
      self.skyInterpolatorWASMIsReady = true;
      self.initializeSkyDirectorWebWorker();
  }

  //Check if the WASM module has already initialized before we set the callback.
  //This happens when the <script> tag in <head> loads and initializes the module
  //before A-Frame creates this component.
  if(Module['calledRun']){
    onRuntimeInitialized();
  }
  else{
    Module['onRuntimeInitialized'] = onRuntimeInitialized;
  }
}
