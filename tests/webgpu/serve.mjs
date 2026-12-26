//Serves the repository plus /page?build=gl|gpu&scene=<name>, one page per build with the
//same sky in it. VENDOR points at a folder holding the A-Frame and three builds.
import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import {fileURLToPath} from 'node:url';
import {scenes, skyMarkup} from './scenes.mjs';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');
const types = {'.js': 'text/javascript', '.mjs': 'text/javascript', '.html': 'text/html', '.wasm': 'application/wasm',
  '.png': 'image/png', '.webp': 'image/webp', '.bmp': 'image/bmp', '.glb': 'model/gltf-binary', '.json': 'application/json'};

//The script list is read out of the example pages, so it cannot drift from them.
function scriptsOf(file){
  const html = fs.readFileSync(path.join(root, 'examples', file), 'utf8').replace(/<!--[\s\S]*?-->/g, '');
  return [...html.matchAll(/<script[^>]*src="\.\.\/[^"]+"[^>]*><\/script>/g)].map(m => m[0]);
}

//s.arch: an arch to shelter under, that far along z.
//Islands all round, near and far, to see weather in front of and behind something.
const LAND = Array.from({length: 26}, function(_, i){
  const angle = i * 2.39996, far = 500 + 165 * i, size = 90 + (i * 53) % 190;
  return `<a-cone position="${far * Math.cos(angle)} ${size * 0.3} ${far * Math.sin(angle)}" radius-bottom="${size * 1.8}" radius-top="${size * 0.35}" height="${size * 0.65}" color="#4d5a3a"></a-cone>`;
}).join('');

//s.posts: stones and posts close by, on land that shows their shadows.
const POSTS = '<a-plane shadow="cast: false" position="0 0.05 0" rotation="-90 0 0" width="600" height="600" color="#5a5648"></a-plane>' + Array.from({length: 14}, (_, i) =>
  `<a-box shadow position="${-26 + (i * 23) % 52} ${1 + i % 3} ${-8 - (i * 37) % 45}" width="${0.6 + i % 3}" height="${2 + 2 * (i % 3)}" depth="${0.6 + (i * 7) % 3}" color="#8a8378"></a-box>`).join('');

function page(build, name, query){
  const s = {...scenes[name], ...JSON.parse(query.get('extra') || '{}')};
  const seed = `<script>
    //Seeded, so both builds draw the same "random" numbers.
    (function(){ let a = 12345; Math.random = function(){ a = (a + 0x6D2B79F5) | 0; let t = Math.imul(a ^ (a >>> 15), 1 | a);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) / 4294967296; }; })();
    window.addEventListener('error', e => { window.HARNESS_ERROR = window.HARNESS_ERROR || e.message; });
    window.addEventListener('unhandledrejection', e => { window.HARNESS_ERROR = window.HARNESS_ERROR || String(e.reason); });
    window.HARNESS_SCENE = ${JSON.stringify(s)};
    window.STARRY_SKY_TIMING = ${query.has('timing')};
  </script>`;
  const head = build === 'gl' ?
    `<script src="/vendor/aframe-1.8.0.min.js"></script>${scriptsOf('desert.html').join('\n')}` :
    `<script type="importmap">{"imports": {"three": "/vendor/three.webgpu.js", "three/webgpu": "/vendor/three.webgpu.js", "three/tsl": "/vendor/three.tsl.js"}}</script>
     <script type="module" src="/vendor/aframe-master.module.min.js"></script>
     ${query.has('timing') ? `<script type="module">import {WebGPURenderer} from 'three'; const init = WebGPURenderer.prototype.init;
       WebGPURenderer.prototype.init = function(){ this.backend.trackTimestamp = true; return init.call(this); };</script>` : ''}${scriptsOf('desert-webgpu.html').join('\n')}`;
  return `<!DOCTYPE html><html><head><meta charset="utf-8">${seed}${head}<style>.a-loader-title,.a-enter-vr{display:none!important}</style></head><body>
    <a-scene light="defaultLightsEnabled: false" xr-mode-ui="enabled: false" shadow="type: pcfsoft" renderer="antialias: ${!!s.antialias}">
      ${skyMarkup(s)}
      <a-entity camera="fov: ${s.fov ?? 80}; far: 10000" position="0 ${s.height ?? 1.6} 0"></a-entity>
      ${query.has('ground') ? '<a-plane rotation="-90 0 0" width="8000" height="8000" color="#a08060"></a-plane><a-sphere position="0 2 -8" radius="1.5" color="#ddd"></a-sphere><a-box position="60 30 -400" width="60" height="60" depth="60" color="#777"></a-box>' : ''}
      ${s.arch !== undefined ? `<a-entity position="0 0 ${s.arch}"><a-box class="roof" position="0 3.7 0" width="7" height="0.6" depth="5" color="#8a8378"${s.glass ? ' material="transparent: true; opacity: 0.3; depthWrite: false"' : ''}></a-box><a-box position="-3 1.7 0" width="1" height="3.4" depth="5" color="#8a8378"></a-box><a-box position="3 1.7 0" width="1" height="3.4" depth="5" color="#8a8378"></a-box></a-entity><a-box position="6 0.5 -5" width="1.5" height="1" depth="1.5" color="#735"></a-box><a-plane position="0 0.02 0" rotation="-90 0 0" width="60" height="60" color="#77706a"></a-plane>` : ''}
      ${s.posts ? POSTS : ''}
      ${s.land ? '<a-plane rotation="-90 0 0" width="9600" height="9600" color="#35505c"></a-plane>' + LAND : ''}
    </a-scene></body></html>`;
}

export function serve(port, vendor){
  return new Promise(function(resolve){
    const server = http.createServer(function(req, res){
      const url = new URL(req.url, 'http://localhost');
      if(url.pathname === '/examples/page'){
        res.writeHead(200, {'content-type': 'text/html'});
        return res.end(page(url.searchParams.get('build'), url.searchParams.get('scene'), url.searchParams));
      }
      const file = url.pathname.startsWith('/vendor/') ? path.join(vendor, url.pathname.slice(8)) : path.join(root, url.pathname);
      if(!file.startsWith(root) && !file.startsWith(vendor)){ res.writeHead(403); return res.end(); }
      fs.readFile(file, function(err, data){
        if(err){ res.writeHead(404); return res.end(); }
        res.writeHead(200, {'content-type': types[path.extname(file)] || 'application/octet-stream', 'cache-control': 'no-store'});
        res.end(data);
      });
    }).listen(port, () => resolve(server));
  });
}
