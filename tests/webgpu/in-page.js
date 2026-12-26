//Runs inside the page: waits for the sky, stops the clock, then ticks a fixed number of
//frames by hand so both builds draw exactly the same moment.
window.HARNESS = {
  ready: async function(){
    const deadline = performance.now() + 25000;
    while(performance.now() < deadline){
      if(window.HARNESS_ERROR) throw new Error('the page threw: ' + window.HARNESS_ERROR);
      const d = window.StarrySky && StarrySky.skyDirectorRef;
      if(d && d.parentComponent.initialized && d.assetManager && d.assetManager.hasLoadedImages && d.lightingManager) return d;
      await new Promise(r => setTimeout(r, 50));
    }
    throw new Error('the sky never became ready');
  },
  run: async function(frames, timing){
    const director = await this.ready();
    const startup = performance.now();
    const sceneEl = document.querySelector('a-scene');
    const renderer = sceneEl.renderer;
    renderer.setAnimationLoop(null);
    await new Promise(r => setTimeout(r, 200));
    const s = {look: [20, 5], ...window.HARNESS_SCENE};
    const isGPU = !!renderer.isWebGPURenderer;
    const component = director.parentComponent;
    const camera = sceneEl.camera;
    //Meteors come at random, so none unless the scene wants them, and then always the same ones.
    const meteors = s.meteors, wanted = director.assetManager.data.skyMeteors;
    let askedAt = 0, batch = null, target = null, jump = 0;
    if(wanted){
      if(meteors){
        const worker = director.webAssemblyWorker, post = worker.postMessage;
        worker.postMessage = function(m){
          if(m.eventType === director.EVENT_REQUEST_METEORS){ m.seed = meteors.seed ?? 7; askedAt = director.time; }
          return post.apply(worker, arguments);
        };
        worker.addEventListener('message', e => { if(e.data.eventType === director.EVENT_RETURN_METEORS && askedAt) batch = batch || e.data.meteors; });
      }
      wanted.rate = meteors ? meteors.rate : 0;
      wanted.faintest = meteors?.faintest ?? 99;
    }
    if(s.weather){
      const clouds = director.renderers.cloudRenderer, {wind, ...rest} = s.weather, settings = clouds.precipitation.weather.settings;
      Object.assign(settings, rest);
      if(wind) settings.wind.set(...wind);
    }
    const aim = function(){
      const list = [];
      for(let o = 0; o < batch.length; o += 176){
        let best = 0;
        for(let k = 0; k < 32; ++k) if(batch[o + 17 + k * 5] > batch[o + 17 + best * 5]) best = k;
        const far = batch[o + 16 + best * 5];
        const p = [0, 1, 2].map(i => batch[o + 2 + i] + batch[o + 5 + i] * far);
        list.push({o, when: batch[o] + batch[o + 1] * best / 31, magnitude: batch[o + 8], p, shower: batch[o + 9], up: p[1] / Math.hypot(...p)});
      }
      target = list.filter(m => m.up > 0.25 && m.when > 3 && (meteors.shower === undefined || m.shower === meteors.shower)).sort((a, b) => a.magnitude - b.magnitude)[meteors.pick];
      jump = (askedAt + target.when + (meteors.late || 0)) * 1000 - (100000 + frames * 16);
    };
    const step = async function(i){
      //A fixed clock, whatever time the page took to load.
      const t = 100000 + i * 16 + (i > frames - 6 ? jump : 0);
      //strike: {x, z, bolt, frames}: lightning that many frames before the picture
      if(s.strike && i === frames - (s.strike.frames ?? 4)) director.renderers.lightningRenderer.strike(s.strike);
      component.tick(t, 16);
      if(target){
        const [x, y, z] = target.p;
        camera.lookAt(camera.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(-z, y, -x)));
      }
      else if(s.track){
        const p = director.skyState[s.track].position;
        camera.lookAt(camera.getWorldPosition(new THREE.Vector3()).add(new THREE.Vector3(-p.z, p.y, -p.x)));
      }
      else if(s.face){
        const p = director.skyState[s.face[0]].position;
        const yaw = Math.atan2(p.z, p.x) + s.face[1] * Math.PI / 180;
        camera.rotation.set(s.face[2] * Math.PI / 180, yaw, 0, 'YXZ');
      }
      else{
        camera.rotation.set(s.look[1] * Math.PI / 180, -s.look[0] * Math.PI / 180, 0, 'YXZ');
      }
      camera.updateMatrixWorld(true);
    };
    //One tick is needed for the first tick hooks, so the timers wrap from the second on.
    await step(0);
    renderer.render(sceneEl.object3D, camera);
    const timers = timing ? (isGPU ? this.timeGPU(renderer, director) : this.timeGL(renderer, director)) : null;
    for(let i = 1; i <= frames; ++i){
      if(meteors && wanted && !target){
        for(let k = 0; k < 25 && !batch; ++k) await new Promise(r => setTimeout(r, 20));
        //None are asked for by day
        if(batch) aim();
      }
      await step(i);
      if(timers) timers.begin('scene');
      renderer.render(sceneEl.object3D, camera);
      //Copied in the same task as the draw: headless Chrome never presents a WebGPU canvas
      //to a page screenshot, and a WebGL one is cleared once the task ends.
      if(i === frames) this.image = renderer.domElement.toDataURL('image/png');
      if(timers) timers.end();
      if(timers) await timers.frame();
      await new Promise(r => requestAnimationFrame(r));
    }
    if(isGPU && renderer.backend.device) await renderer.backend.device.queue.onSubmittedWorkDone();
    const deg = v => +(Math.asin(v.y) * 180 / Math.PI).toFixed(2);
    return {meteor: target ? {magnitude: target.magnitude, shower: target.shower, falling: director.renderers.meteorRenderer.falling().length} : undefined, ready: Math.round(startup), sunAlt: deg(director.skyState.sun.position), moonAlt: deg(director.skyState.moon.position),
      ms: timers ? timers.report() : undefined};
  },
  wrap: function(director, begin, end){
    const list = director.renderers;
    Object.keys(list).forEach(function(name){
      const tick = list[name] && list[name].tick;
      if(!tick) return;
      list[name].tick = function(){ begin(name.replace('Renderer', '')); const r = tick.apply(this, arguments); end(); return r; };
    });
  },
  median: function(samples){
    const out = {};
    let total = 0;
    Object.keys(samples).forEach(function(k){
      const v = samples[k].slice(Math.floor(samples[k].length / 3)).sort((a, b) => a - b);
      const m = v[v.length >> 1] || 0;
      total += m;
      out[k] = +m.toFixed(3);
    });
    out.total = +total.toFixed(3);
    return out;
  },
  timeGL: function(renderer, director){
    const gl = renderer.getContext();
    const ext = gl.getExtension('EXT_disjoint_timer_query_webgl2');
    const samples = {}, pending = [];
    const begin = function(name){ const q = gl.createQuery(); gl.beginQuery(ext.TIME_ELAPSED_EXT, q); pending.push([name, q]); };
    const end = function(){ gl.endQuery(ext.TIME_ELAPSED_EXT); };
    this.wrap(director, begin, end);
    return {begin, end, report: () => HARNESS.median(samples), frame: async function(){
      gl.flush();
      for(const [name, q] of pending.splice(0)){
        while(!gl.getQueryParameter(q, gl.QUERY_RESULT_AVAILABLE)) await new Promise(r => setTimeout(r, 1));
        (samples[name] = samples[name] || []).push(gl.getQueryParameter(q, gl.QUERY_RESULT) / 1e6);
        gl.deleteQuery(q);
      }
    }};
  },
  //Every render and compute pass three opens writes a pair of timestamps. Passes are
  //credited to whichever renderer's tick opened them.
  timeGPU: function(renderer, director){
    const samples = {};
    const backend = renderer.backend;
    let current = 'other', owners = new Map();
    const pools = () => ['render', 'compute'].map(k => backend.timestampQueryPool[k]).filter(Boolean);
    const hooked = new WeakSet();
    const hook = function(){
      pools().forEach(function(pool){
        if(hooked.has(pool)) return;
        hooked.add(pool);
        const allocate = pool.allocateQueriesForContext;
        pool.allocateQueriesForContext = function(uid){ if(!owners.has(uid)) owners.set(uid, current); return allocate.apply(this, arguments); };
      });
    };
    hook();
    //Reading the scene's depth splits the frame's pass in two. Without this the second half's start
    //would overwrite the first's, and only the second half would be counted.
    const copy = backend.copyFramebufferToTexture;
    backend.copyFramebufferToTexture = function(texture, context){
      const pass = this.get(context), writes = pass.currentPass && pass.descriptor.timestampWrites;
      if(!writes) return copy.apply(this, arguments);
      pass.descriptor.timestampWrites = {querySet: writes.querySet, endOfPassWriteIndex: writes.endOfPassWriteIndex};
      copy.apply(this, arguments);
      pass.descriptor.timestampWrites = writes;
    };
    const begin = name => { current = name; };
    const end = () => { current = 'other'; };
    this.wrap(director, begin, end);
    return {begin, end, report: () => HARNESS.median(samples), frame: async function(){
      hook();
      await renderer.resolveTimestampsAsync('render');
      await renderer.resolveTimestampsAsync('compute');
      const sums = {};
      owners.forEach(function(name, uid){
        pools().forEach(pool => { if(pool.timestamps.has(uid)) sums[name] = (sums[name] || 0) + pool.timestamps.get(uid); });
      });
      pools().forEach(pool => pool.timestamps.clear());
      owners = new Map();
      Object.keys(sums).forEach(k => (samples[k] = samples[k] || []).push(sums[k]));
    }};
  }
};
