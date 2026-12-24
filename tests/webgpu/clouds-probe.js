//Evaluated in the page by shoot.mjs --eval, in either build: reads back the cloud noise,
//the density at thousands of points, and the shadow maps after a scripted run of frames.
//clouds-compare.py sets the two builds' answers side by side:
//  node tests/webgpu/shoot.mjs --build gl --scene overcast --eval tests/webgpu/clouds-probe.js > gl.txt
//  the same with --build gpu > gpu.txt, then python3 tests/webgpu/clouds-compare.py gl.txt gpu.txt
(async () => {
  const d = StarrySky.skyDirectorRef, r = d.renderer, L = d.cloudLUTLibrary, clouds = d.assetManager.data.skyCloud, sky = d.skyState;
  const gpu = !!r.isWebGPURenderer;
  const b64 = function(a){ const u = new Uint8Array(a.buffer, a.byteOffset, a.byteLength); let s = ''; for(let i = 0; i < u.length; i += 32768) s += String.fromCharCode.apply(null, u.subarray(i, i + 32768)); return btoa(s); };
  const bytes = f => Uint8Array.from(f, v => Math.round(v * 255));
  const T = gpu ? await import('three/tsl') : null;
  const G = gpu ? await import('/src/webgpu/nodes/cloud-density.js') : null;
  const P = gpu ? await import('/src/webgpu/passes/cloud-shadows.js') : null;

  //Runs body for width x height pixels and hands back their vec4s.
  let quad;
  const glDraw = function(material, width, height){
    if(!quad){ quad = new THREE.Mesh(new THREE.PlaneGeometry(2, 2)); quad.frustumCulled = false; const s = new THREE.Scene(); s.add(quad); quad.stage = s; }
    const target = new THREE.WebGLRenderTarget(width, height, {type: THREE.FloatType, minFilter: THREE.NearestFilter, magFilter: THREE.NearestFilter, depthBuffer: false});
    quad.material = material;
    const before = r.getRenderTarget();
    r.setRenderTarget(target); r.render(quad.stage, new THREE.Camera()); r.setRenderTarget(before);
    const out = new Float32Array(width * height * 4);
    r.readRenderTargetPixels(target, 0, 0, width, height, out);
    target.dispose();
    return out;
  };
  const glMaterial = (body, uniforms) => new THREE.ShaderMaterial({uniforms, vertexShader: 'void main(){ gl_Position = vec4(position, 1.0); }', fragmentShader: body, depthTest: false, depthWrite: false, blending: THREE.NoBlending});
  const gpuRun = async function(count, body){
    const a = new THREE.StorageBufferAttribute(count, 4), s = T.storage(a, 'vec4', count);
    const pass = T.Fn(() => { s.element(T.instanceIndex).assign(body(T.instanceIndex)); })().compute(count);
    r.compute(pass);
    const out = new Float32Array((await r.getArrayBufferAsync(a)).slice(0));
    pass.dispose();
    return out;
  };
  //kind '2D', '2DArray' or '3D'; size x size reads at texel centres of a grid that fine.
  const read = function(texture, kind, size, third, level){
    const depth = kind === '3D' ? size : 1;
    if(!gpu) return glDraw(glMaterial(`precision highp float; precision highp sampler${kind}; uniform sampler${kind} t;
      void main(){ ivec2 p = ivec2(gl_FragCoord.xy); vec2 uv = (vec2(p.x, p.y % ${size}) + 0.5) / ${size}.0; float z = float(p.y / ${size});
        gl_FragColor = textureLod(t, ${kind === '2D' ? 'uv' : kind === '3D' ? `vec3(uv, (z + 0.5) / ${size}.0)` : `vec3(uv, ${third}.0)`}, ${level}.0); }`, {t: {value: texture}}), size, size * depth);
    return gpuRun(size * size * depth, function(i){
      const uv = T.vec2(i.mod(size), i.div(size).mod(size)).add(0.5).div(size);
      if(kind === '3D') return T.texture3D(texture, T.vec3(uv, T.float(i.div(size * size)).add(0.5).div(size))).level(0);
      const node = T.texture(texture, uv).level(level);
      return kind === '2DArray' ? node.depth(third) : node;
    });
  };
  const out = {};
  out.baseNoise = b64(bytes(await read(L.baseNoise, '3D', 128, 0, 0)));
  out.detailNoise = b64(bytes(await read(L.detailNoise, '3D', 32, 0, 0)));
  out.weatherMap = b64(bytes(await read(L.weatherMap, '2D', 512, 0, 0)));

  //Density. A quarter of the points within 5km, the rest out to 120km; heights through both decks.
  const N = 96;
  //coverage, type, mid coverage, mid type, noise offset
  const configs = [[0.4, 0.55, 0, 0, 0, 0], [0.75, 0.2, 0.4, 0, 0, 0], [0.2, 1, 0, 0, 0, 0], [0.4, 0.8, 0.6, 0.5, 123456.7, 301234.5], [0.9, 0, 0.7, 1, 359000.2, 77.7], [0.1, 0.35, 0.2, 0.1, 5000.1, 250000.3], [0.6, 0.65, 0, 0, 200000.4, 10.0]];
  const points = new Float32Array(N * N * 4);
  let seed = 7;
  const random = () => { seed = (seed * 1103515245 + 12345) % 2147483648; return seed / 2147483648; };
  const R = (d.assetManager.data.skyAtmosphericParameters.radiusOfEarth) * 1000;
  for(let i = 0; i < N * N; ++i){
    const reach = i % 4 ? 120000 : 5000, x = (2 * random() - 1) * reach, z = (2 * random() - 1) * reach;
    const h = i % 2 ? 300 + 3000 * random() : 300 + 9000 * random();
    points.set([x, h - (x * x + z * z) / (2 * R), z, Math.hypot(x, h, z)], i * 4);
  }
  const pointMap = new THREE.DataTexture(points, N, N, THREE.RGBAFormat, THREE.FloatType);
  pointMap.needsUpdate = true;
  out.density = [];
  if(gpu){
    const U = G.createCloudUniforms(d), D = G.createCloudDensity(U);
    U.cloudWindDirection.value.set(0.6, 0.8);
    const at = i => T.texture(pointMap).load(T.ivec2(T.int(i.mod(N)), T.int(i.div(N)))).toVar();
    const passes = [i => { const q = at(i); return T.vec4(D.lowDensityFull(q.xyz, q.w), D.lowDensityCheap(q.xyz, q.w), D.midDensityFull(q.xyz, q.w), D.midDensityCheap(q.xyz, q.w)); },
      i => { const q = at(i); return T.vec4(D.densityFull(q.xyz, q.w), T.select(D.mayHaveDensity(q.xyz, q.w), 1.0, 0.0), D.height(q.xyz), D.distanceToHeight(q.y.div(q.w), D.shellTop())); }];
    for(const c of configs){
      ['cloudCoverage', 'cloudType', 'midCloudCoverage', 'midCloudType'].forEach((n, k) => { U[n].value = c[k]; });
      U.cloudNoiseOffset.value.set(c[4], c[5]);
      for(const p of passes) out.density.push(b64(await gpuRun(N * N, p)));
    }
  }
  else{
    const uniforms = {points: {value: pointMap}, cloudBaseNoise: {value: L.baseNoise}, cloudDetailNoise: {value: L.detailNoise}, cloudWeatherMap: {value: L.weatherMap},
      cloudCoverage: {value: 0}, cloudType: {value: 0}, midCloudCoverage: {value: 0}, midCloudType: {value: 0}, midCloudHeight: {value: clouds.midHeight}, cloudStartHeight: {value: clouds.startHeight}, cloudEndHeight: {value: clouds.endHeight},
      cloudFadeInEndPercent: {value: clouds.fadeInEndPercent}, cloudFadeOutStartPercent: {value: clouds.fadeOutStartPercent}, cloudCutoffDistance: {value: clouds.cutoffDistance}, cloudObserverRadius: {value: R + 1000 * d.assetManager.data.skyAtmosphericParameters.cameraHeight},
      cloudNoiseOffset: {value: new THREE.Vector2()}, cloudWindDirection: {value: new THREE.Vector2(0.6, 0.8)}};
    const head = 'precision highp float; precision highp sampler3D; uniform sampler2D points;\n' + StarrySky.Materials.Clouds.cloudDensity.partialFragmentShader + '\nvoid main(){ vec4 q = texelFetch(points, ivec2(gl_FragCoord.xy), 0); float hf;\n';
    const passes = ['gl_FragColor = vec4(cloudLowDensityFull(q.xyz, q.w, hf), cloudLowDensityCheap(q.xyz, q.w), midCloudDensityFull(q.xyz, q.w), midCloudDensityCheap(q.xyz, q.w)); }',
      'gl_FragColor = vec4(cloudDensityFull(q.xyz, q.w), cloudMayHaveDensity(q.xyz, q.w) ? 1.0 : 0.0, cloudHeight(q.xyz), cloudDistanceToHeight(q.y / q.w, cloudShellTopHeight())); }'].map(b => glMaterial(head + b, uniforms));
    for(const c of configs){
      ['cloudCoverage', 'cloudType', 'midCloudCoverage', 'midCloudType'].forEach((n, k) => { uniforms[n].value = c[k]; });
      uniforms.cloudNoiseOffset.value.set(c[4], c[5]);
      for(const m of passes) out.density.push(b64(glDraw(m, N, N)));
    }
  }

  //Shadows: a fresh renderer, driven through the same frames. Still, then with wind, a moving
  //camera and a light quick enough to need extra strips.
  const sun0 = sky.sun.position.clone(), moon0 = sky.moon.position.clone(), camera0 = d.globalCameraPosition.clone();
  out.shadows = [];
  for(const run of [{wind: [0, 0], turn: 0, walk: 0}, {wind: [40, 25], turn: 0, walk: 0.5}, {wind: [900, -400], turn: 2e-5, walk: 3}]){
    clouds.velocity.set(...run.wind);
    let shadows, U, midTarget, clock = 0, step = 1000 / 60, last = 0;
    const strips = [];
    if(gpu){ U = G.createCloudUniforms(d); shadows = new P.CloudShadows(d, U, G.createCloudDensity(U)); }
    else shadows = new StarrySky.Renderers.CloudRenderer(d);
    const render = r.render;
    if(!gpu) r.render = function(s, c){ const u = s.children[0] && s.children[0].material && s.children[0].material.uniforms; if(u && u.cloudShadowMapExtent && !u.cloudJitter) midTarget = {texture: r.getRenderTarget().texture, extent: u.cloudShadowMapExtent.value}; return render.apply(r, arguments); };
    for(let i = 0; i < 40; ++i){
      const t = 500000 + i * 16;
      sky.sun.position.copy(sun0).applyAxisAngle(new THREE.Vector3(0, 0, 1), run.turn * i);
      sky.moon.position.copy(moon0).applyAxisAngle(new THREE.Vector3(1, 0, 0), run.turn * i);
      d.globalCameraPosition.set(camera0.x + run.walk * i, camera0.y, camera0.z - 2 * run.walk * i);
      if(gpu){
        if(i > 0){ step += (t - last - step) * 0.05; clock += step; }
        last = t;
        const drift = (clouds.startSeed + clock) / 500;
        U.cloudNoiseOffset.value.set(G.wrapNoiseOffset(-d.globalCameraPosition.z - clouds.velocity.x * drift), G.wrapNoiseOffset(-d.globalCameraPosition.x - clouds.velocity.y * drift));
      }
      shadows.tick(t);
      strips.push(shadows.groundShadow.stripsPerFrame.slice());
    }
    r.render = render;
    if(gpu && clouds.midCoverage > 0) midTarget = {texture: shadows.midMap, extent: shadows.midMapExtent.value};
    const g = shadows.groundShadow, maps = {};
    for(const [level, size] of [[0, 384], [2, 192], [4, 48]]){
      maps['fine' + level] = b64(await read(g.texture, '2DArray', level ? size : 256, 0, level));
      maps['wide' + level] = b64(await read(g.texture, '2DArray', level ? size : 256, 1, level));
      if(midTarget) maps['mid' + level] = b64(await read(midTarget.texture, '2D', level ? size : 256, 0, level));
    }
    out.shadows.push({strips: JSON.stringify(strips), extent: midTarget ? midTarget.extent : null, maps,
      contract: [g.fade.x, g.fade.y, g.planeHeight, g.observerRadius, g.centre.x, g.centre.y, g.resolution, ...g.cascades[0].toArray(), ...g.cascades[1].toArray()]});
  }
  sky.sun.position.copy(sun0); sky.moon.position.copy(moon0); d.globalCameraPosition.copy(camera0);
  return out;
})()
